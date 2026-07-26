import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { formatKES } from '../utils/currency';

export default function TourCard({ tour, showIncludes = false }) {
  const t = tour;
  return (
    <Reveal className="tour-card" data-cat={t.category}>
      <div
        className="tour-card-img"
        style={{ background: `linear-gradient(135deg, ${t.color}dd, ${t.color}66)` }}
      >
        {t.emoji}
        {t.badge && <span className="tour-badge">{t.badge}</span>}
      </div>
      <div className="tour-card-body">
        <h3>{t.name}</h3>
        <div className="tour-meta">
          {t.destination && <span><i className="fas fa-map-marker-alt"></i>{t.destination}</span>}
          <span><i className="fas fa-clock"></i>{t.duration}</span>
          {t.groupSize && <span><i className="fas fa-users"></i>{t.groupSize}</span>}
        </div>
        <p className="tour-desc">{t.desc}</p>
        {showIncludes && t.includes && (
          <div className="tour-includes">
            <strong>Includes:</strong> <span>{t.includes.join(', ')}</span>
          </div>
        )}
        <div className="tour-footer">
          <div className="tour-price">{formatKES(t.price)} <span>/ person</span></div>
          <Link to={`/booking?tour=${encodeURIComponent(t.name)}`} className="btn-sm">Book Now</Link>
        </div>
      </div>
    </Reveal>
  );
}
