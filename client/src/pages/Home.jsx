import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DESTINATIONS, TOURS } from '../data/data';
import DestinationCard from '../components/DestinationCard';
import DestinationModal from '../components/DestinationModal';
import TourCard from '../components/TourCard';
import TestimonialSlider from '../components/TestimonialSlider';
import BookBanner from '../components/BookBanner';

export default function Home() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DESTINATIONS;
    return DESTINATIONS.filter(
      (d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q) || d.category.includes(q)
    );
  }, [query]);

  function handleHeroSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/destinations?search=${encodeURIComponent(query.trim())}`);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">EXPLORE. DISCOVER. EXPERIENCE.</p>
          <h1 className="hero-title">AFRICA<br />IS CALLING</h1>
          <p className="hero-sub">Discover the beauty of Africa with Afri-Tours.<br />Unforgettable journeys. Authentic experiences.</p>
          <div className="hero-actions">
            <Link to="/tours" className="btn-primary">EXPLORE TOURS →</Link>
            <Link to="/destinations" className="btn-ghost">VIEW DESTINATIONS</Link>
          </div>
        </div>
        <form className="hero-search" onSubmit={handleHeroSearch}>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search destinations, tours, safaris…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              list="heroSuggestions"
            />
            <datalist id="heroSuggestions">
              {DESTINATIONS.map((d) => <option key={d.id} value={d.name} />)}
            </datalist>
            <button type="submit"><i className="fas fa-search"></i></button>
          </div>
        </form>
        <div className="hero-scroll">
          <span>Scroll to explore</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      <section className="features">
        <div className="feature-item">
          <i className="fas fa-binoculars"></i>
          <div>
            <strong>Wildlife Safaris</strong>
            <p>Experience Africa's incredible wildlife in their natural habitat.</p>
          </div>
        </div>
        <div className="feature-item">
          <i className="fas fa-mountain"></i>
          <div>
            <strong>Breathtaking Destinations</strong>
            <p>From the Serengeti to Victoria Falls, explore iconic places.</p>
          </div>
        </div>
        <div className="feature-item">
          <i className="fas fa-users"></i>
          <div>
            <strong>Local Experiences</strong>
            <p>Connect with local cultures and create lasting memories.</p>
          </div>
        </div>
        <div className="feature-item">
          <i className="fas fa-shield-alt"></i>
          <div>
            <strong>Safe &amp; Reliable</strong>
            <p>Your safety and comfort are our top priority.</p>
          </div>
        </div>
      </section>

      <section className="section destinations-section" id="destinations">
        <div className="section-header">
          <p className="section-eyebrow">POPULAR DESTINATIONS</p>
          <h2>Where will you go?</h2>
          <div className="dest-search">
            <input
              type="text"
              placeholder="Search destinations…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <i className="fas fa-search"></i>
          </div>
        </div>
        <div className="destinations-grid">
          {filtered.map((d) => (
            <DestinationCard key={d.id} destination={d} onSelect={setSelected} />
          ))}
          {filtered.length === 0 && <p className="no-results">No destinations match your search.</p>}
        </div>
        <div className="section-cta">
          <Link to="/destinations" className="btn-primary">See All Destinations</Link>
        </div>
      </section>

      <section className="section tours-section">
        <div className="section-header">
          <p className="section-eyebrow">HANDPICKED FOR YOU</p>
          <h2>Featured Tours</h2>
        </div>
        <div className="tours-grid">
          {TOURS.map((t) => <TourCard key={t.id} tour={t} />)}
        </div>
        <div className="section-cta">
          <Link to="/tours" className="btn-primary">Browse All Tours</Link>
        </div>
      </section>

      <section className="section why-section">
        <div className="why-inner">
          <div className="why-text">
            <p className="section-eyebrow">WHY AFRI-TOURS</p>
            <h2>Your journey, our passion</h2>
            <p className="why-desc">
              Since 2010, Afri-Tours has been crafting bespoke African adventures for travellers from around the
              world. We partner with local guides, eco-friendly lodges, and community programmes to ensure every
              trip leaves a positive mark on the land and its people.
            </p>
            <ul className="why-list">
              <li><i className="fas fa-check-circle"></i> 15+ years of expertise across 28 African nations</li>
              <li><i className="fas fa-check-circle"></i> 100% tailor-made itineraries</li>
              <li><i className="fas fa-check-circle"></i> 24/7 on-ground support</li>
              <li><i className="fas fa-check-circle"></i> IATA-certified travel specialists</li>
              <li><i className="fas fa-check-circle"></i> Responsible, sustainable tourism</li>
            </ul>
            <Link to="/about" className="btn-primary">Learn More About Us</Link>
          </div>
          <div className="why-stats">
            <div className="stat"><span className="stat-num">12K+</span><span className="stat-label">Happy Travellers</span></div>
            <div className="stat"><span className="stat-num">28</span><span className="stat-label">Countries Covered</span></div>
            <div className="stat"><span className="stat-num">150+</span><span className="stat-label">Tour Packages</span></div>
            <div className="stat"><span className="stat-num">15</span><span className="stat-label">Years Experience</span></div>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="section-header">
          <p className="section-eyebrow">WHAT TRAVELLERS SAY</p>
          <h2>Real stories, real journeys</h2>
        </div>
        <TestimonialSlider />
      </section>

      <BookBanner />

      <DestinationModal destination={selected} onClose={() => setSelected(null)} />
    </>
  );
}
