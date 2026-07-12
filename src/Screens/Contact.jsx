import emailjs from "@emailjs/browser";
import { useState } from "react";
import "../styles/Main.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    projectType: "",
    enquiry: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    } else if (!/^[A-Za-z ]+$/.test(formData.fullName)) {
      newErrors.fullName = "Only alphabets are allowed";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!formData.projectType) newErrors.projectType = "Select a project type";

    if (!formData.enquiry) newErrors.enquiry = "Select enquiry type";

    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setSuccess("");

    const templateParams = {
      full_name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      project_type: formData.projectType,
      enquiry: formData.enquiry,
      message: formData.message,
      time: new Date().toLocaleString(),
    };

    try {
      await emailjs.send(
        "service_eslo227",
        "template_epfrbjt",
        templateParams,
        "RETHAmS7vy7u91I1b",
      );

      setSuccess("✅ Message sent successfully!");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        projectType: "",
        enquiry: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error(error);
      alert("Failed to send message. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-header">
        <p className="contact-tag">GET IN TOUCH</p>

        <h2>
          Let's Build Something
          <span> Exceptional Together</span>
        </h2>

        <p className="contact-description">
          Whether you're planning a residential, commercial or industrial
          project, our structural engineering experts are ready to help. Contact
          us today and let's discuss how we can bring your vision to life with
          safe, innovative and reliable structural solutions.
        </p>
      </div>

      <div className="contact-cards">
        <div className="contact-card">
          <div className="card-icon">
            <FaPhoneAlt />
          </div>

          <h3>Call Us</h3>

          <p>+91 80564 51650</p>
        </div>

        <div className="contact-card">
          <div className="card-icon">
            <FaEnvelope />
          </div>

          <h3>Email</h3>

          <p>inspirestructures@gmail.com</p>
        </div>

        <div className="contact-card">
          <div className="card-icon">
            <FaMapMarkerAlt />
          </div>

          <h3>Office</h3>

          <p>
            148 E,
            <br />
            Santhoshi Matha Kovil Street,
            <br />
            Madukkarai,
            <br />
            Tamil Nadu - 641105
          </p>
        </div>

        <div className="contact-card">
          <div className="card-icon">
            <FaClock />
          </div>

          <h3>Working Hours</h3>

          <p>
            Monday - Saturday
            <br />
            9:00 AM - 6:00 PM
          </p>
        </div>
      </div>

      <div className="contact-wrapper">
        <div className="contact-left">
          <h3>Request a Free Consultation</h3>

          <p>
            Fill out the form and our engineering team will contact you as soon
            as possible.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-grid">
            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                className={errors.fullName ? "error-input" : ""}
              />

              {errors.fullName && (
                <span className="error-text">{errors.fullName}</span>
              )}
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "error-input" : ""}
              />

              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? "error-input" : ""}
              />

              {errors.phone && (
                <span className="error-text">{errors.phone}</span>
              )}
            </div>

            <div className="form-group">
              <label>Project Type</label>

              <div className="select-wrapper">
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className={errors.projectType ? "error-input" : ""}
                >
                  <option value="">Select Project Type</option>

                  <option>Residential Building</option>

                  <option>Commercial Building</option>

                  <option>Industrial Building</option>

                  <option>Villa / Individual House</option>

                  <option>Apartment / Multi-Storey</option>

                  <option>Factory / Warehouse</option>

                  <option>Structural Design</option>

                  <option>Structural Analysis</option>

                  <option>Structural Audit</option>

                  <option>Renovation / Retrofitting</option>

                  <option>Site Consultation</option>

                  <option>Other</option>
                </select>

                <span className="select-arrow">⌄</span>
              </div>

              {errors.projectType && (
                <span className="error-text">{errors.projectType}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Purpose of Enquiry</label>

            <div className="select-wrapper">
              <select
                name="enquiry"
                value={formData.enquiry}
                onChange={handleChange}
                className={errors.enquiry ? "error-input" : ""}
              >
                <option value="">Select Enquiry Type</option>

                <option>Request a Quotation</option>

                <option>Book a Consultation</option>

                <option>Structural Design</option>

                <option>Structural Analysis</option>

                <option>Structural Audit</option>

                <option>Renovation / Retrofitting</option>

                <option>Site Visit</option>

                <option>Project Discussion</option>

                <option>General Enquiry</option>
              </select>

              <span className="select-arrow">⌄</span>
            </div>

            {errors.enquiry && (
              <span className="error-text">{errors.enquiry}</span>
            )}
          </div>

          <div className="form-group">
            <label>Message</label>

            <textarea
              rows="6"
              name="message"
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? "error-input" : ""}
            ></textarea>

            {errors.message && (
              <span className="error-text">{errors.message}</span>
            )}
          </div>

          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}

            {!loading && <FaArrowRight />}
          </button>
          {success && <p className="success-message">{success}</p>}
        </form>
      </div>
      {/* Map */}

      <div className="map-section">
        <h3>Visit Our Office</h3>

        <iframe
          title="Office Location"
          src="https://www.google.com/maps?q=148%20E%20Santhoshi%20Matha%20Kovil%20Street%20Madukkarai%20Tamil%20Nadu%20641105&output=embed"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>

      {/* CTA */}

      <div className="contact-cta">
        <h2>Ready To Start Your Project?</h2>

        <p>
          Let's discuss your ideas and create structures that stand the test of
          time.
        </p>

        <button
          className="btn"
          onClick={() =>
            document
              .getElementById("contact")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          Contact Now
        </button>
      </div>
    </section>
  );
}

export default Contact;
