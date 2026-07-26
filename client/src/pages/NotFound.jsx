import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="section-eyebrow">404</p>
      <h1>This trail doesn't exist</h1>
      <p>The page you're looking for has wandered off the map.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </section>
  );
}
