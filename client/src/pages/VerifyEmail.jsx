import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AuthLayout from '../components/AuthLayout';

export default function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { verifyEmail, resendVerification } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState(location.state?.email || '');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [resent, setResent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await verifyEmail({ email, code });
      showToast('Email verified! You can now log in.', 'fa-check-circle');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    setError('');
    if (!email) {
      setError('Enter your email above first.');
      return;
    }
    setBusy(true);
    try {
      await resendVerification(email);
      setResent(true);
      showToast('New verification code sent.', 'fa-paper-plane');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Verify your email"
      subtitle={
        location.state?.justSignedUp
          ? "We've sent a 6-digit code to your email. Enter it below to activate your account."
          : 'Enter the 6-digit code sent to your email to activate your account.'
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error"><i className="fas fa-circle-exclamation"></i> {error}</div>}
        {resent && <div className="auth-success"><i className="fas fa-check-circle"></i> A new code was sent.</div>}
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label>Verification Code</label>
          <input
            type="text"
            required
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            placeholder="123456"
            className="code-input"
          />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={busy}>
          {busy ? 'Verifying…' : 'Verify Email'}
        </button>
        <button type="button" className="link-btn" onClick={handleResend} disabled={busy}>
          Resend code
        </button>
      </form>
      <p className="auth-hint">
        <i className="fas fa-envelope-open-text"></i> No email provider is connected in this build — open the
        <strong> envelope icon</strong> in the bottom-right corner to view your simulated verification email.
      </p>
    </AuthLayout>
  );
}
