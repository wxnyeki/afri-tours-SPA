import { useEffect, useState } from 'react';
import { subscribeToInbox, markRead } from '../services/emailService';

const REAL_EMAIL_CONFIGURED = Boolean(
  import.meta.env.VITE_EMAILJS_SERVICE_ID &&
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
);

export default function DevInbox() {
  const [open, setOpen] = useState(false);
  const [emails, setEmails] = useState([]);

  useEffect(() => subscribeToInbox(setEmails), []);

  if (REAL_EMAIL_CONFIGURED) return null; // real emails are being sent — no need for the dev panel

  const unread = emails.filter((e) => !e.read).length;

  return (
    <div className="dev-inbox">
      <button className="dev-inbox-toggle" onClick={() => setOpen((v) => !v)} aria-label="Dev email inbox">
        <i className="fas fa-envelope"></i>
        {unread > 0 && <span className="dev-inbox-badge">{unread}</span>}
      </button>
      {open && (
        <div className="dev-inbox-panel">
          <div className="dev-inbox-header">
            <div>
              <strong>Dev Inbox</strong>
              <p>No email provider connected — emails simulate here instead. See README.</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close">&times;</button>
          </div>
          <div className="dev-inbox-list">
            {emails.length === 0 && <p className="dev-inbox-empty">No emails yet.</p>}
            {emails.map((e) => (
              <div key={e.id} className={`dev-inbox-item ${e.read ? '' : 'unread'}`} onClick={() => markRead(e.id)}>
                <p className="dev-inbox-subject">{e.subject}</p>
                <p className="dev-inbox-to">to {e.to}</p>
                <p className="dev-inbox-msg">{e.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
