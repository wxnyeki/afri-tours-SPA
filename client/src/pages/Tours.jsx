import { useMemo, useState } from 'react';
import { TOURS } from '../data/data';
import TourCard from '../components/TourCard';
import BookBanner from '../components/BookBanner';
import PageHero from '../components/PageHero';

const CATEGORIES = [
  { key: 'all', label: 'All Tours' },
  { key: 'safari', label: 'Safari' },
  { key: 'adventure', label: 'Adventure' },
  { key: 'beach', label: 'Beach' },
  { key: 'city', label: 'City' }
];

export default function Tours() {
  const [category, setCategory] = useState('all');

  const filtered = useMemo(
    () => (category === 'all' ? TOURS : TOURS.filter((t) => t.category === category)),
    [category]
  );

  return (
    <>
      <PageHero title="Our Tour Packages" subtitle="Handcrafted itineraries designed to immerse you in the true spirit of Africa." />
      <section className="section">
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="filter-bar" style={{ marginBottom: 32 }}>
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                className={`filter-btn ${category === c.key ? 'active' : ''}`}
                onClick={() => setCategory(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="tours-grid">
            {filtered.map((t) => <TourCard key={t.id} tour={t} showIncludes />)}
          </div>
        </div>
      </section>
      <BookBanner />
    </>
  );
}
