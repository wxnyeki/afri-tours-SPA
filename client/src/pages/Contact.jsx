import { useState } from 'react';
import { useToast } from '../context/ToastContext';
import BookBanner from '../components/BookBanner';
import PageHero from '../components/PageHero';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    showToast('Message sent! We will be in touch soon.', 'fa-paper-plane');
  }

  return (
    <>
      <PageHero title="Contact Us" subtitle="Our team is ready to help you plan the African adventure of a lifetime." />
      <div className="contact-wrap">
        <div className="contact-info">
          <h2>Get in touch</h2>
          <p>Whether you have a question, need advice on which tour suits you, or are ready to book — we would love to hear from you.</p>
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-envelope"></i></div>
            <div><h4>Email</h4><p>afritours@gmail.com</p></div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-phone"></i></div>
            <div><h4>Phone</h4><p>0793847271</p><p>0791393936</p></div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
            <div><h4>Office</h4><p>Safari House, Kimathi Street<br />Nairobi, Kenya</p></div>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><i className="fas fa-clock"></i></div>
            <div><h4>Hours</h4><p>Mon–Fri: 8am–6pm EAT<br />Sat: 9am–1pm EAT</p></div>
          </div>
          <div style={{ marginTop: 28 }}>
            <a href="tel:0793847271" className="btn-primary" style={{ marginRight: 12 }}><i className="fas fa-phone"></i> Call Now</a>
            <a href="mailto:afritours@gmail.com" className="btn-primary" style={{ background: 'var(--savanna)', borderColor: 'var(--savanna)' }}><i className="fas fa-envelope"></i> Email Us</a>
          </div>
        </div>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: 24, color: 'var(--savanna-dark)' }}>
            Send a Message
          </h2>
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group"><label>First Name</label><input type="text" placeholder="John" required /></div>
                <div className="form-group"><label>Last Name</label><input type="text" placeholder="Doe" required /></div>
                <div className="form-group"><label>Email Address</label><input type="email" placeholder="john@example.com" required /></div>
                <div className="form-group"><label>Phone Number</label><input type="tel" placeholder="+254 700 000 000" /></div>
                <div className="form-group">
                  <label>Subject</label>
                  <select>
                    <option>General Enquiry</option>
                    <option>Tour Booking</option>
                    <option>Safari Package</option>
                    <option>Group Travel</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Preferred Contact</label>
                  <select>
                    <option>Email</option>
                    <option>Phone</option>
                    <option>WhatsApp</option>
                  </select>
                </div>
                <div className="form-group full"><label>Message</label><textarea placeholder="Tell us about your dream African adventure…" required></textarea></div>
                <div className="form-group full"><button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button></div>
              </div>
            </form>
          ) : (
            <div className="form-success">
              <i className="fas fa-check-circle" style={{ fontSize: '2rem', marginBottom: 8 }}></i>
              <p>Thank you! Your message has been received. We will reply within 24 hours.</p>
            </div>
          )}
        </div>
      </div>
      <BookBanner />
    </>
  );
}
