export default function AuthLayout({ title, subtitle, children }) {
  return (
    <section className="auth-section">
      <div className="auth-box">
        <div className="auth-header">
          <span className="logo-icon">🌍</span>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
