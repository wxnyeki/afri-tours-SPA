import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AuthLayout from '../components/AuthLayout';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(form);
      showToast('Welcome back!', 'fa-check-circle');
      navigate(from, { replace: true });
    } catch (err) {
      if (err.code === 'UNVERIFIED') {
        navigate('/verify-email', { state: { email: form.email } });
        return;
      }
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to manage your bookings and saved trips.">
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error"><i className="fas fa-circle-exclamation"></i> {error}</div>}
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <div className="password-input">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label="Toggle password visibility">
              <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </button>
          </div>
        </div>
        <div className="auth-row">
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={busy}>
          {busy ? 'Logging in…' : 'Log In'}
        </button>
      </form>
      <p className="auth-switch">Don't have an account? <Link to="/signup">Sign up</Link></p>
    </AuthLayout>
  );
}
