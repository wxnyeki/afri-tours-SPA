import { useEffect, useState } from 'react';
import { TESTIMONIALS } from '../data/data';

export default function TestimonialSlider() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="testimonials-track">
        {TESTIMONIALS.map((t, i) => (
          <div key={t.name} className={`testimonial-slide ${i === idx ? 'active' : ''}`}>
            <div className="test-card">
              <div className="test-stars">{'★'.repeat(t.stars)}</div>
              <p className="test-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="test-author-name">{t.name}</div>
              <div className="test-author-loc">{t.location}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="test-dots">
        {TESTIMONIALS.map((t, i) => (
          <button
            key={t.name}
            className={`test-dot ${i === idx ? 'active' : ''}`}
            onClick={() => setIdx(i)}
            aria-label={`Show testimonial ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
}
