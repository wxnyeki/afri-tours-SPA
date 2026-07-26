import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-name">🌍 AFRI-TOURS</span>
          <p>Unforgettable journeys across the African continent. Authentic. Safe. Extraordinary.</p>
          <div className="socials">
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/destinations">Destinations</Link></li>
            <li><Link to="/tours">Tours</Link></li>
            <li><Link to="/safaris">Safaris</Link></li>
            <li><Link to="/experiences">Experiences</Link></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/booking">Book a Tour</Link></li>
          </ul>
        </div>
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p><i className="fas fa-envelope"></i> afritours@gmail.com</p>
          <p><i className="fas fa-phone"></i> 0793847271</p>
          <p><i className="fas fa-phone"></i> 0791393936</p>
          <p><i className="fas fa-map-marker-alt"></i> Nairobi, Kenya</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Afri-Tours. All rights reserved.</p>
      </div>
    </footer>
  );
}
