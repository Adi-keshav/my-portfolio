import { FaHeart } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          Built with <FaHeart className="heart-icon" /> by Aditya Patil
        </p>
        <p className="footer-copyright">
          © {currentYear} All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
