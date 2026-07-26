import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageHero from '../components/PageHero';

export default function Account() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    showToast("You've been signed out.", 'fa-check-circle');
    navigate('/');
  }

  return (
    <>
      <PageHero title="My Account" subtitle="Manage your Afri-Tours profile." />
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', background: '#fff', borderRadius: 16, padding: 48, boxShadow: 'var(--shadow-lg)' }}>
          <div className="account-avatar"><i className="fas fa-user"></i></div>
          <h2 style={{ fontFamily: 'var(--font-display)', textAlign: 'center', marginTop: 16 }}>{user.name}</h2>
          <p style={{ textAlign: 'center', color: 'var(--grey)', marginBottom: 32 }}>{user.email}</p>
          <div className="account-detail-row">
            <span>Account status</span>
            <span className="badge-verified"><i className="fas fa-check-circle"></i> Verified</span>
          </div>
          <div className="account-detail-row">
            <span>Member since</span>
            <span>{new Date(user.createdAt).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: 32 }} onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Sign Out
          </button>
        </div>
      </section>
    </>
  );
}
