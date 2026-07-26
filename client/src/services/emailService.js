// ===== EMAIL SERVICE =====
// This project runs entirely in the browser with no backend server, so it can't
// send real email on its own. Two modes are supported:
//
// 1. DEV INBOX (default, zero setup): "sent" emails are written to localStorage
//    and surfaced in-app via the DevInbox widget (bottom-right envelope icon),
//    so you can click through signup/verification/reset flows end-to-end.
//
// 2. REAL EMAIL via EmailJS (optional): if you add VITE_EMAILJS_SERVICE_ID,
//    VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY to a .env file
//    (see .env.example) and create a free account at https://www.emailjs.com,
//    real emails will be sent to the user's actual inbox instead.

const INBOX_KEY = 'afritours_dev_inbox';
const LISTENERS = new Set();

function readInbox() {
  try {
    return JSON.parse(localStorage.getItem(INBOX_KEY)) || [];
  } catch {
    return [];
  }
}

function writeInbox(items) {
  localStorage.setItem(INBOX_KEY, JSON.stringify(items));
  LISTENERS.forEach((fn) => fn(items));
}

export function subscribeToInbox(fn) {
  LISTENERS.add(fn);
  fn(readInbox());
  return () => LISTENERS.delete(fn);
}

export function getInbox() {
  return readInbox();
}

export function clearInbox() {
  writeInbox([]);
}

function isRealEmailConfigured() {
  return Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );
}

async function sendViaEmailJS({ to, subject, message }) {
  // Loaded from CDN only when real credentials are present, so the app has
  // zero extra dependencies in dev-inbox mode.
  const emailjs = await import('https://cdn.jsdelivr.net/npm/@emailjs/browser@4/+esm');
  emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    { to_email: to, subject, message }
  );
}

/**
 * "Sends" an email. Returns { mode: 'real' | 'dev', id }.
 */
export async function sendEmail({ to, subject, message, meta }) {
  if (isRealEmailConfigured()) {
    try {
      await sendViaEmailJS({ to, subject, message });
      return { mode: 'real' };
    } catch (err) {
      console.error('EmailJS send failed, falling back to dev inbox:', err);
    }
  }
  const inbox = readInbox();
  const entry = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    to,
    subject,
    message,
    meta: meta || {},
    sentAt: new Date().toISOString(),
    read: false
  };
  writeInbox([entry, ...inbox].slice(0, 30));
  return { mode: 'dev', id: entry.id };
}

export function markRead(id) {
  writeInbox(readInbox().map((e) => (e.id === id ? { ...e, read: true } : e)));
}
