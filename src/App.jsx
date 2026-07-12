import Home from "./Screens/Home";
import About from "./Screens/About";
import Services from "./Screens/Services";
import Contact from "./Screens/Contact";
import Footer from "./Screens/Footer";

import logo from "./assets/logo.png";

import "./styles/Main.css";
function App() {
  return (
    <>
      <header className="header">
        <div className="logo-container">
          <img src={logo} alt="Inspire Structures" className="logo-img" />

          <div className="logo-text">
            <h2>INSPIRE STRUCTURES</h2>
            <span>STRUCTURAL ENGINEERING EXCELLENCE</span>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="header-btn">
          Get In Touch →
        </a>
      </header>

      <main>
        <section id="home">
          <Home />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
