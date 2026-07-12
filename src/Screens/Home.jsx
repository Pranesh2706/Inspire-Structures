import "../App.css";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

import pic14 from "../assets/pic14.jpg";
import pic15 from "../assets/pic 15.jpg";

import ImageWithLoader from "./ImageWithLoader";

function Home() {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-left">
          <p className="tagline">STRUCTURAL ENGINEERING EXCELLENCE</p>

          <h1>
            Building Today,
            <br />
            Empowering <span>Tomorrow.</span>
          </h1>

          <p className="hero-desc">
            Inspire Structures delivers innovative structural engineering
            solutions with a commitment to safety, precision and lasting
            performance.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="btn">
              Explore Our Services →
            </a>

            <a href="#contact" className="btn-outline">
              Contact Us
            </a>
          </div>

          {/* <div className="hero-features">
            <div className="feature-item">
              <h3>Safety First</h3>
              <p>Every project follows strict safety standards.</p>
            </div>

            <div className="feature-item">
              <h3>Precision</h3>
              <p>Accurate structural calculations.</p>
            </div>

            <div className="feature-item">
              <h3>Innovation</h3>
              <p>Modern engineering solutions.</p>
            </div>

            <div className="feature-item">
              <h3>Built To Last</h3>
              <p>Designed for long-term durability.</p>
            </div>
          </div> */}
        </div>

        <div className="hero-right">
          <ImageWithLoader src={pic14} alt="Structural Engineering" />
        </div>

        <div className="floating-buttons">
          <a href="tel:+918056451650" className="call-btn">
            <FaPhoneAlt />
          </a>

          <a
            href="https://wa.me/918056451650?text=Hello%20Inspire%20Structures,%20I%20am%20interested%20in%20your%20structural%20engineering%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>
      </section>

      {/* ================= ABOUT PREVIEW ================= */}

      {/* <section className="about-company-section">
        <div className="about-company-content">
          <p className="tagline">ABOUT OUR COMPANY</p>

          <h2>
            Engineering Strength.
            <br />
            <span>Building Trust.</span>
          </h2>

          <p>
            Inspire Structures combines technical expertise, innovative design,
            and engineering excellence to create safe, durable, and efficient
            structures. From residential buildings to industrial projects, every
            solution is designed to perform for generations.
          </p>

          <div className="company-stats">
            <div className="company-stat">
              <h3>500+</h3>
              <span>Projects</span>
            </div>

            <div className="company-stat">
              <h3>20+</h3>
              <span>Years</span>
            </div>

            <div className="company-stat">
              <h3>50+</h3>
              <span>Engineers</span>
            </div>

            <div className="company-stat">
              <h3>100%</h3>
              <span>Safety</span>
            </div>
          </div>
        </div>

        <div className="about-company-card">
          <ImageWithLoader src={pic15} alt="About Company" />
        </div>
      </section> */}
    </>
  );
}

export default Home;
