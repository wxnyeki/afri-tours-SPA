import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AuthLayout from '../components/AuthLayout';

export default function ForgotPassword() {
  const [step, setStep] = useState('request'); // 'request' | 'reset'
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { requestPasswordReset, resetPassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleRequest(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await requestPasswordReset(email);
      showToast('If that email exists, a reset code has been sent.', 'fa-paper-plane');
      setStep('reset');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleReset(e) {
    e.preventDefault();
    setError('');
    if (newPassword !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      await resetPassword({ email, code, newPassword });
      showToast('Password updated. Please log in.', 'fa-check-circle');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (step === 'request') {
    return (
      <AuthLayout title="Forgot your password?" subtitle="Enter your email and we'll send a reset code.">
        <form className="auth-form" onSubmit={handleRequest}>
          {error && <div className="auth-error"><i className="fas fa-circle-exclamation"></i> {error}</div>}
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={busy}>
            {busy ? 'Sending…' : 'Send Reset Code'}
          </button>
        </form>
        <p className="auth-switch">Remembered it? <Link to="/login">Back to login</Link></p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Enter the code we sent you along with a new password.">
      <form className="auth-form" onSubmit={handleReset}>
        {error && <div className="auth-error"><i className="fas fa-circle-exclamation"></i> {error}</div>}
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Reset Code</label>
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
        <div className="form-group">
          <label>New Password</label>
          <input type="password" required minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="At least 8 characters" />
        </div>
        <div className="form-group">
          <label>Confirm New Password</label>
          <input type="password" required minLength={8} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter new password" />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={busy}>
          {busy ? 'Updating…' : 'Reset Password'}
        </button>
        <button type="button" className="link-btn" onClick={() => setStep('request')}>
          Didn't get a code? Request again
        </button>
      </form>
      <p className="auth-hint">
        <i className="fas fa-envelope-open-text"></i> No email provider is connected in this build — open the
        <strong> envelope icon</strong> in the bottom-right corner to view your simulated reset email.
      </p>
    </AuthLayout>
  );
}
