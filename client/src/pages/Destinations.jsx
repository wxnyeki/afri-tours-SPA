import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DESTINATIONS } from '../data/data';
import DestinationCard from '../components/DestinationCard';
import DestinationModal from '../components/DestinationModal';
import BookBanner from '../components/BookBanner';
import PageHero from '../components/PageHero';

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'safari', label: 'Safari' },
  { key: 'adventure', label: 'Adventure' },
  { key: 'beach', label: 'Beach' },
  { key: 'city', label: 'City' },
  { key: 'cultural', label: 'Cultural' }
];

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const s = searchParams.get('search');
    if (s) setQuery(s);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const matchesQuery = !q || d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q) || d.category.includes(q);
      const matchesCat = category === 'all' || d.category === category;
      return matchesQuery && matchesCat;
    });
  }, [query, category]);

  function handleQueryChange(v) {
    setQuery(v);
    setSearchParams(v ? { search: v } : {});
  }

  return (
    <>
      <PageHero title="Destinations" subtitle="From savanna to shoreline — explore the places that make Africa unforgettable." />
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="dest-search" style={{ maxWidth: 420, margin: '0 auto 28px' }}>
            <input
              type="text"
              placeholder="Search destinations…"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
            />
            <i className="fas fa-search"></i>
          </div>
          <div className="filter-bar" style={{ marginBottom: 32, justifyContent: 'center' }}>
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
          <div className="destinations-grid">
            {filtered.map((d) => (
              <DestinationCard key={d.id} destination={d} onSelect={setSelected} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="no-results" id="noResults">No destinations match your search.</p>
          )}
        </div>
      </section>
      <BookBanner />
      <DestinationModal destination={selected} onClose={() => setSelected(null)} />
    </>
  );
}
