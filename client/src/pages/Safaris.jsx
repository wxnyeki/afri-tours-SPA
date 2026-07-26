import { Link } from 'react-router-dom';
import { SAFARI_PACKAGES, TOURS } from '../data/data';
import { formatKES } from '../utils/currency';
import Reveal from '../components/Reveal';
import TourCard from '../components/TourCard';
import BookBanner from '../components/BookBanner';
import PageHero from '../components/PageHero';

export default function Safaris() {
  const safariTours = TOURS.filter((t) => t.category === 'safari');

  return (
    <>
      <PageHero title="Safari Experiences" subtitle="Track the Big Five, witness the Great Migration, and sleep under a sky full of stars." />
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="section-header">
            <p className="section-eyebrow">OUR SAFARI PACKAGES</p>
            <h2>Choose Your Safari</h2>
          </div>
          <div className="safari-grid">
            {SAFARI_PACKAGES.map((s) => (
              <Reveal key={s.name} className="tour-card">
                <div
                  className="tour-card-img"
                  style={{ background: 'linear-gradient(135deg,#3B4A2Fdd,#8B5E3C66)' }}
                >
                  {s.emoji}
                </div>
                <div className="tour-card-body">
                  <h3>{s.name}</h3>
                  <div className="tour-meta">
                    <span><i className="fas fa-map-marker-alt"></i>{s.location}</span>
                    <span><i className="fas fa-clock"></i>{s.days} Days</span>
                  </div>
                  <div className="tour-footer" style={{ marginTop: 16 }}>
                    <div className="tour-price">From {formatKES(s.price)}</div>
                    <Link to={`/booking?tour=${encodeURIComponent(s.name)}`} className="btn-sm">Book</Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 64 }}>
            <p className="section-eyebrow" style={{ textAlign: 'center' }}>FEATURED SAFARI TOURS</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', textAlign: 'center', marginBottom: 36 }}>
              Top Safari Picks
            </h2>
            <div className="tours-grid">
              {safariTours.map((t) => <TourCard key={t.id} tour={t} />)}
            </div>
          </div>

          <div style={{ marginTop: 64, background: 'var(--savanna-dark)', borderRadius: 16, padding: 48, textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', color: '#fff', marginBottom: 12 }}>Custom Safari</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 28 }}>
              Tell us your dream and we will craft a bespoke safari itinerary just for you.
            </p>
            <Link to="/booking?tour=Custom+Safari" className="btn-primary">Design My Safari</Link>
          </div>
        </div>
      </section>
      <BookBanner />
    </>
  );
}
