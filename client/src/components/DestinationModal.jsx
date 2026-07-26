import { Link } from 'react-router-dom';
import SmartImage from './SmartImage';

export default function DestinationModal({ destination, onClose }) {
  if (!destination) return null;
  const d = destination;
  return (
    <div className={`modal-overlay ${d ? 'open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>
        <SmartImage
          src={d.image}
          fallbackSrc={d.fallbackImage}
          alt={d.name}
          style={{ height: 240, borderRadius: 18, objectFit: 'cover', width: '100%', marginBottom: 16 }}
        />
        <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--gold)', fontWeight: 600 }}>{d.country}</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: 12 }}>{d.name}</h2>
        <span style={{ display: 'inline-block', background: 'var(--gold)', color: '#fff', fontSize: '0.75rem', fontWeight: 600, padding: '4px 12px', borderRadius: 20, marginBottom: 16 }}>{d.tag}</span>
        <p style={{ color: 'var(--grey)', lineHeight: 1.8, marginBottom: 24 }}>{d.desc}</p>
        <Link to={`/booking?dest=${encodeURIComponent(d.name)}`} className="btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
          Book This Destination
        </Link>
      </div>
    </div>
  );
}
