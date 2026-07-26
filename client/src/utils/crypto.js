// Lightweight helpers for the demo auth system.
// NOTE: this app has no real server, so "hashing" here just avoids storing
// plaintext passwords in localStorage — it is NOT production-grade security.
// See README.md "Going to production" for how to replace this with a real backend.

export async function hashPassword(password) {
  const enc = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export function generateToken() {
  return Array.from(crypto.getRandomValues(new Uint8Array(24)))
    .map(b => b.toString(16).padStart(2, '0')).join('');
}

export function generateSixDigitCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}
