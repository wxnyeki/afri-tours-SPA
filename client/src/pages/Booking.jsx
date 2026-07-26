import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import BookBanner from '../components/BookBanner';
import PageHero from '../components/PageHero';

const TOUR_OPTIONS = [
  'Great Migration Safari',
  'Kilimanjaro Summit Trek',
  'Zanzibar Beach Escape',
  'Victoria Falls Adventure',
  'Okavango Delta Mokoro',
  'Cape Town Discovery',
  'Custom Safari',
  'Other'
];

export default function Booking() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const tourParam = searchParams.get('tour') || '';
  const destParam = searchParams.get('dest') || '';
  const tourInOptions = TOUR_OPTIONS.includes(tourParam);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    showToast('Booking sent. Confirmation within 24 hours.', 'fa-check-circle');
  }

  return (
    <>
      <PageHero title="Book Your Adventure" subtitle="Fill in the form below and our specialists will confirm your booking within 24 hours." />
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div style={{ maxWidth: 780, margin: '0 auto', background: '#fff', borderRadius: 16, padding: 48, boxShadow: 'var(--shadow-lg)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 8, color: 'var(--savanna-dark)' }}>
            Booking Request Form
          </h2>
          <p style={{ color: 'var(--grey)', fontSize: '0.9rem', marginBottom: 32 }}>
            All bookings are confirmed by our team within 24 hours. No payment required at this stage.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group"><label>First Name *</label><input type="text" placeholder="First name" required /></div>
                <div className="form-group"><label>Last Name *</label><input type="text" placeholder="Last name" required /></div>
                <div className="form-group"><label>Email Address *</label><input type="email" placeholder="your@email.com" required /></div>
                <div className="form-group"><label>Phone / WhatsApp *</label><input type="tel" placeholder="+254 700 000 000" required /></div>
                <div className="form-group"><label>Nationality</label><input type="text" placeholder="e.g. Kenyan" /></div>
                <div className="form-group">
                  <label>Number of Travellers *</label>
                  <select required defaultValue="">
                    <option value="" disabled>Select…</option>
                    <option>1</option><option>2</option><option>3</option><option>4</option>
                    <option>5-8</option><option>9-15</option><option>16+</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Select Tour *</label>
                  <select required defaultValue={tourInOptions ? tourParam : ''}>
                    <option value="" disabled>Choose a tour…</option>
                    {TOUR_OPTIONS.map((t) => <option key={t}>{t}</option>)}
                    {tourParam && !tourInOptions && <option>{tourParam}</option>}
                  </select>
                </div>
                <div className="form-group"><label>Preferred Destination</label><input type="text" defaultValue={destParam} placeholder="e.g. Masai Mara, Kenya" /></div>
                <div className="form-group"><label>Preferred Start Date *</label><input type="date" required /></div>
                <div className="form-group">
                  <label>Flexible on Dates?</label>
                  <select>
                    <option>Yes, flexible by 1 week</option>
                    <option>Yes, flexible by 1 month</option>
                    <option>No, fixed dates</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Budget per Person (KES)</label>
                  <select>
                    <option>Under KES 130,000</option>
                    <option>KES 130,000 – 260,000</option>
                    <option>KES 260,000 – 455,000</option>
                    <option>KES 455,000 – 650,000</option>
                    <option>KES 650,000+</option>
                    <option>Flexible</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Accommodation Preference</label>
                  <select>
                    <option>Luxury Lodge</option>
                    <option>Tented Camp</option>
                    <option>Mid-range Hotel</option>
                    <option>Budget / Hostel</option>
                    <option>No Preference</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label>Special Requests / Additional Info</label>
                  <textarea placeholder="Dietary requirements, medical needs, special occasions, specific interests…"></textarea>
                </div>
                <div className="form-group full" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <input type="checkbox" id="terms" required style={{ width: 18, height: 18, accentColor: 'var(--gold)' }} />
                  <label htmlFor="terms" style={{ fontSize: '0.85rem', color: 'var(--grey)', cursor: 'pointer' }}>
                    I agree to the <a href="#" style={{ color: 'var(--gold)' }}>Terms &amp; Conditions</a> and{' '}
                    <a href="#" style={{ color: 'var(--gold)' }}>Privacy Policy</a>
                  </label>
                </div>
                <div className="form-group full">
                  <button type="submit" className="btn-primary" style={{ width: '100%', padding: 16, fontSize: '1rem' }}>
                    Submit Booking Request
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="form-success">
              <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: '#10b981', marginBottom: 16, display: 'block' }}></i>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: 8 }}>Booking Request Received!</h3>
              <p>Thank you for choosing Afri-Tours. Our team will contact you within 24 hours to confirm your booking and discuss next steps.</p>
              <p style={{ marginTop: 12 }}>
                For urgent enquiries call: <strong><a href="tel:0793847271" style={{ color: 'var(--gold)' }}>0793847271</a></strong> or{' '}
                <strong><a href="tel:0791393936" style={{ color: 'var(--gold)' }}>0791393936</a></strong>
              </p>
            </div>
          )}
        </div>
      </section>
      <BookBanner />
    </>
  );
}
