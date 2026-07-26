import { Link } from 'react-router-dom';
import { EXPERIENCES } from '../data/data';
import Reveal from '../components/Reveal';
import BookBanner from '../components/BookBanner';
import PageHero from '../components/PageHero';

export default function Experiences() {
  return (
    <>
      <PageHero title="Unique Experiences" subtitle="Go beyond the game drive — immerse yourself in Africa's culture, cuisine and landscapes." />
      <section className="section">
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="experiences-grid">
            {EXPERIENCES.map((e) => (
              <Reveal key={e.id} className="tour-card">
                <div
                  className="tour-card-img"
                  style={{ background: `linear-gradient(135deg, ${e.color1}dd, ${e.color2}cc)` }}
                >
                  {e.emoji}
                </div>
                <div className="tour-card-body">
                  <h3>{e.name}</h3>
                  <p className="tour-desc">{e.desc}</p>
                  <Link to={`/booking?tour=${encodeURIComponent(e.bookingParam)}`} className="btn-sm" style={{ marginTop: 8, display: 'inline-block' }}>
                    Book Experience
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BookBanner />
    </>
  );
}
