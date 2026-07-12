import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import "../styles/Main.css";
import ImageWithLoader from "./ImageWithLoader";

import pic9 from "../assets/pic9.jpg";
import pic10 from "../assets/pic10.avif";
import pic6 from "../assets/pic6.jpg";
// import pic7 from "../assets/pic7.jpg";
import pic12 from "../assets/pic12.jpg";
import pic13 from "../assets/pic13.avif";
import pic20 from "../assets/pic20.avif";

const services = [
  {
    title: "Commercial Buildings",
    image: pic9,
    description:
      "Structural planning and design for offices, shopping complexes and business centres.",
    details: [
      "RCC Structural Design",
      "Steel Design",
      "Structural Analysis",
      "Earthquake Resistant Design",
      "IS Code Compliance",
      "Site Consultation",
    ],
  },

  {
    title: "Residential Structures",
    image: pic10,
    description:
      "Safe, durable and cost-effective structural solutions for villas and apartments.",
    details: [
      "Villa Design",
      "Apartment Structures",
      "Foundation Design",
      "Beam & Column Design",
      "Load Analysis",
      "Construction Support",
    ],
  },

  {
    title: "Water Tank Design",
    image: pic6,
    description: "Overhead, underground and elevated water tank design.",
    details: [
      "Overhead Tanks",
      "Underground Tanks",
      "Circular Tanks",
      "Rectangular Tanks",
      "Capacity Analysis",
      "IS Standards",
    ],
  },

  {
    title: "Steel Structures",
    image: pic20,
    description: "Steel industrial buildings and warehouse structures.",
    details: [
      "PEB Structures",
      "Industrial Sheds",
      "Warehouse Design",
      "Steel Connections",
      "Fabrication Drawings",
      "Site Inspection",
    ],
  },

  {
    title: "Foundation Engineering",
    image: pic12,
    description: "Strong and durable foundation engineering solutions.",
    details: [
      "Pile Foundations",
      "Raft Foundations",
      "Footing Design",
      "Soil Analysis",
      "Settlement Checks",
      "Structural Stability",
    ],
  },

  {
    title: "3D Structural Modeling",
    image: pic13,
    description: "Modern BIM and 3D visualization services.",
    details: [
      "3D Modeling",
      "BIM",
      "Structural Drawings",
      "Construction Planning",
      "Visualization",
      "Clash Detection",
    ],
  },
];

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    document.body.style.overflow = selectedService ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedService(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <section className="services-section" id="services">
        <div className="services-header">
          <p className="section-tag">OUR SERVICES</p>

          <h2>
            Comprehensive Structural
            <span> Engineering Solutions</span>
          </h2>

          <p>
            We deliver modern structural engineering services for residential,
            commercial, industrial and infrastructure projects.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={() => setSelectedService(service)}
            >
              <div className="service-image">
                <ImageWithLoader src={service.image} alt={service.title} />
              </div>

              <div className="service-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <button className="learn-btn">View Details →</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="modal-overlay"
            onClick={() => setSelectedService(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="service-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{
                opacity: 0,
                scale: 0.85,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 40,
              }}
              transition={{
                duration: 0.35,
              }}
            >
              <button
                className="close-btn"
                onClick={() => setSelectedService(null)}
              >
                ✕
              </button>

              <motion.img
                src={selectedService.image}
                alt={selectedService.title}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              />

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                {selectedService.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                {selectedService.description}
              </motion.p>

              <motion.h4
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Services Included
              </motion.h4>

              <ul>
                {selectedService.details.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: 0.35 + i * 0.06,
                    }}
                  >
                    ✓ {item}
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                className="contact-btn"
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                onClick={() => setSelectedService(null)}
              >
                Get Free Consultation →
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Services;
