import "../styles/Main.css";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
  FaLinkedin,
  FaArrowUp,
  FaArrowRight,
} from "react-icons/fa";

function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      {/* CTA */}

      <div className="footer-cta">
        <div>
          <h2>Ready To Build Something Exceptional?</h2>

          <p>
            Let's discuss your project and create structures that stand the test
            of time.
          </p>
        </div>

        <a href="#contact" className="footer-cta-btn">
          Get Free Consultation
          <FaArrowRight />
        </a>
      </div>

      {/* Main Footer */}

      <div className="footer-container">
        {/* Company */}

        <div className="footer-box company-box">
          <h2 className="footer-logo">
            INSPIRE <span>STRUCTURES</span>
          </h2>

          <p className="footer-company-text">
            Inspire Structures provides safe, economical and innovative
            structural engineering solutions for residential, commercial and
            industrial projects with a commitment to quality and engineering
            excellence.
          </p>

          <div className="footer-socials">
            <a
              href="https://wa.me/918056451650"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://www.instagram.com/inspirestructures"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/in/inspire-structures-9a3141184"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Links */}

        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="#home">Home</a>
            </li>

            <li>
              <a href="#about">About</a>
            </li>

            <li>
              <a href="#services">Services</a>
            </li>

            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Services */}

        <div className="footer-box">
          <h3>Services</h3>

          <ul>
            <li>Residential Buildings</li>

            <li>Commercial Buildings</li>

            <li>Industrial Structures</li>

            <li>Structural Design</li>

            <li>Structural Audit</li>
          </ul>
        </div>

        {/* Contact */}

        <div className="footer-box">
          <h3>Contact</h3>

          <div className="footer-contact">
            <p>
              <FaPhoneAlt />
              +91 80564 51650
            </p>

            <p>
              <FaEnvelope />
              inspirestructures@gmail.com
            </p>

            <p>
              <FaMapMarkerAlt />
              148 E, Santhoshi Matha Kovil Street,
              <br />
              Madukkarai,
              <br />
              Tamil Nadu - 641105
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Inspire Structures. All Rights Reserved.
        </p>

        <button onClick={scrollTop}>
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
