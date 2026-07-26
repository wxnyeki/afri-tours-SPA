// ===== AUTH SERVICE =====
// A localStorage-backed mock backend so the full auth UX (signup, email
// verification, login, sign out, forgot/reset password) works end-to-end
// without a real server. See README.md "Going to production" to swap this
// for a real API.

import { hashPassword, generateSixDigitCode } from '../utils/crypto';
import { sendEmail } from './emailService';

const USERS_KEY = 'afritours_users';
const SESSION_KEY = 'afritours_session';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}
function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function findUser(email) {
  return readUsers().find((u) => u.email.toLowerCase() === String(email).toLowerCase());
}
function saveUser(user) {
  const users = readUsers();
  const idx = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
  if (idx >= 0) users[idx] = user; else users.push(user);
  writeUsers(users);
}
function publicUser(user) {
  if (!user) return null;
  const { passwordHash, verificationCode, resetCode, resetExpires, ...rest } = user;
  return rest;
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}
function setSession(email) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email, loggedInAt: new Date().toISOString() }));
}
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function getCurrentUser() {
  const session = getSession();
  if (!session) return null;
  const user = findUser(session.email);
  return publicUser(user);
}

export async function signup({ name, email, password }) {
  if (!name || !email || !password) throw new Error('All fields are required.');
  if (password.length < 8) throw new Error('Password must be at least 8 characters.');
  if (findUser(email)) throw new Error('An account with this email already exists.');

  const passwordHash = await hashPassword(password);
  const verificationCode = generateSixDigitCode();
  const user = {
    name,
    email,
    passwordHash,
    verified: false,
    verificationCode,
    createdAt: new Date().toISOString()
  };
  saveUser(user);

  await sendEmail({
    to: email,
    subject: 'Verify your Afri-Tours account',
    message: `Hi ${name}, welcome to Afri-Tours! Your verification code is ${verificationCode}. Enter it on the verification page to activate your account.`,
    meta: { type: 'verify', email, code: verificationCode }
  });

  return publicUser(user);
}

export async function verifyEmail({ email, code }) {
  const user = findUser(email);
  if (!user) throw new Error('No account found for this email.');
  if (user.verified) return publicUser(user);
  if (user.verificationCode !== code) throw new Error('That verification code is incorrect.');
  user.verified = true;
  delete user.verificationCode;
  saveUser(user);
  return publicUser(user);
}

export async function resendVerification(email) {
  const user = findUser(email);
  if (!user) throw new Error('No account found for this email.');
  if (user.verified) throw new Error('This account is already verified.');
  const verificationCode = generateSixDigitCode();
  user.verificationCode = verificationCode;
  saveUser(user);
  await sendEmail({
    to: email,
    subject: 'Your new Afri-Tours verification code',
    message: `Your new verification code is ${verificationCode}.`,
    meta: { type: 'verify', email, code: verificationCode }
  });
}

export async function login({ email, password }) {
  const user = findUser(email);
  if (!user) throw new Error('Incorrect email or password.');
  const passwordHash = await hashPassword(password);
  if (passwordHash !== user.passwordHash) throw new Error('Incorrect email or password.');
  if (!user.verified) {
    const err = new Error('Please verify your email before logging in.');
    err.code = 'UNVERIFIED';
    throw err;
  }
  setSession(user.email);
  return publicUser(user);
}

export function logout() {
  clearSession();
}

export async function requestPasswordReset(email) {
  const user = findUser(email);
  // Always resolve without error even if the user doesn't exist, so the UI
  // never reveals which emails are registered.
  if (!user) return;
  const resetCode = generateSixDigitCode();
  user.resetCode = resetCode;
  user.resetExpires = new Date(Date.now() + 1000 * 60 * 30).toISOString(); // 30 min
  saveUser(user);
  await sendEmail({
    to: email,
    subject: 'Reset your Afri-Tours password',
    message: `We received a request to reset your password. Your reset code is ${resetCode}. This code expires in 30 minutes. If you didn't request this, you can ignore this email.`,
    meta: { type: 'reset', email, code: resetCode }
  });
}

export async function resetPassword({ email, code, newPassword }) {
  const user = findUser(email);
  if (!user || !user.resetCode) throw new Error('This reset code is invalid or has expired.');
  if (user.resetCode !== code) throw new Error('That reset code is incorrect.');
  if (new Date(user.resetExpires) < new Date()) throw new Error('This reset code has expired. Please request a new one.');
  if (newPassword.length < 8) throw new Error('Password must be at least 8 characters.');
  user.passwordHash = await hashPassword(newPassword);
  delete user.resetCode;
  delete user.resetExpires;
  saveUser(user);
}
