import "../styles/Main.css";
import pic17 from "../assets/pic-17.avif";

import { FaUsers, FaShieldAlt, FaLightbulb, FaClock } from "react-icons/fa";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-left">
        <p className="section-tag">ABOUT US</p>

        <h2 className="about-heading">
          Engineering Strength.
          <br />
          <span>Building Trust.</span>
        </h2>

        <p className="about-description">
          At Inspire Structures, we combine technical expertise, innovative
          design, and a client-first approach to deliver safe, sustainable, and
          efficient structural engineering solutions for residential,
          commercial, industrial and infrastructure projects.
        </p>

        <div className="about-features">
          <div className="about-feature">
            <FaUsers />
            <h4>Experienced Team</h4>
            <p>Skilled engineers with years of industry expertise.</p>
          </div>

          <div className="about-feature">
            <FaShieldAlt />
            <h4>Quality & Safety</h4>
            <p>We prioritize safety and maintain the highest standards.</p>
          </div>

          <div className="about-feature">
            <FaLightbulb />
            <h4>Innovative Solutions</h4>
            <p>Modern engineering solutions tailored for every project.</p>
          </div>

          <div className="about-feature">
            <FaClock />
            <h4>On-Time Delivery</h4>
            <p>We value your time and execute projects efficiently.</p>
          </div>
        </div>
      </div>

      <div className="about-right">
        <img src={pic17} alt="About Inspire Structures" />
      </div>

      <div className="about-stats">
        <div className="stat-box">
          <h3>150+</h3>
          <span>Projects Completed</span>
        </div>

        <div className="stat-box">
          <h3>100+</h3>
          <span>Happy Clients</span>
        </div>

        <div className="stat-box">
          <h3>15+</h3>
          <span>Years Experience</span>
        </div>

        <div className="stat-box">
          <h3>50+</h3>
          <span>Expert Engineers</span>
        </div>
      </div>
    </section>
  );
}

export default About;
