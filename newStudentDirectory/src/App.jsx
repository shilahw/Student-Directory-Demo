import { useState } from "react";
import "./App.css";

// Header with search bar
const Header = ({ title }) => (
  <header className="header">
    <h1>{title}</h1>
    <input type="text" placeholder="Search Here!" />
  </header>
);

// Hero Section
const Hero = () => (
  <section className="hero">
    <h3>Find the service provider you are looking for</h3>
    <button>Start!</button>
  </section>
);

// Service Card Section
const ServiceCard = ({ nameInput, description }) => (
  <div className="serviceCard">
    <h3>{nameInput}</h3>
    <p>{description}</p>
  </div>
);

// Provider Card Section
const ProviderCard = ({ nameInput, rating }) => (
  <div className="providerCard">
    <h4>{nameInput}</h4>
    <p>Rating: {rating}</p>
  </div>
);

// Contact Form Section (simplified)
const ContactForm = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message: ${message}`);
    setMessage(""); // clear textarea
  };

  return (
    <form onSubmit={handleSubmit} className="contactForm">
      <textarea
        placeholder="Message Here!"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit">Send!</button>
    </form>
  );
};

// Footer Section
const Footer = () => (
  <footer className="footer">
    <p>2025 Student Directory Service Site</p>
  </footer>
);

// Main App
function App() {
  return (
    <div>
      <Header title="Student Directory Service Finder" />
      <Hero />

      <h2>Services</h2>
      <div className="services">
        <ServiceCard
          nameInput="Math Tutors"
          description="Helpful math students near you!"
        />
        <ServiceCard
          nameInput="Science Professors"
          description="Guidance from field experts."
        />
        <ServiceCard
          nameInput="Dorm Cleaning"
          description="Help to get your space organized..."
        />
      </div>

      <h2>Ratings</h2>
      <div className="people">
        <ProviderCard nameInput="Shilah Watson" rating={5} />
        <ProviderCard nameInput="Jessie James" rating={1} />
      </div>

      <h2>Contact Info</h2>
      <ContactForm />

      <Footer />
    </div>
  );
}

export default App;
