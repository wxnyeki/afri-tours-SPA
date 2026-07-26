import { Link } from 'react-router-dom';

export default function BookBanner() {
  return (
    <section className="book-banner">
      <div className="book-banner-inner">
        <h2>Ready for your African adventure?</h2>
        <p>Book your dream trip today — our specialists are standing by.</p>
        <div className="banner-contacts">
          <a href="tel:0793847271"><i className="fas fa-phone"></i> 0793847271</a>
          <a href="tel:0791393936"><i className="fas fa-phone"></i> 0791393936</a>
          <a href="mailto:afritours@gmail.com"><i className="fas fa-envelope"></i> afritours@gmail.com</a>
        </div>
        <Link to="/booking" className="btn-white">BOOK NOW →</Link>
      </div>
    </section>
  );
}
