import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaDatabase,
  FaServer,
  FaShoppingCart,
  FaMobileAlt,
  FaCode,
  FaRocket,
} from "react-icons/fa";
import "../Components/Dynamic.css";
import { FaGlobe } from "react-icons/fa"; // you can choose any other icon too
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
function DynamicWebsite() {
   useEffect(() => {
     AOS.init({
       duration: 1000, 
       once: true, 
     });
   }, []);
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-dynamic text-white d-flex align-items-center mt-2">
        <div className="container mt-5">
          <h1 className="hero-title fw-bold" style={{ color: "#fcd34d" }}>
            Dynamic Website Development
          </h1>
          <p className="hero-subtitle mt-3">
            Interactive, database-driven websites tailored to your business
            needs.
          </p>
          <a href="#services" className="btn btn-warning btn-lg mt-3 hero-btn">
            Explore Services
          </a>
        </div>
      </section>

      {/* About / Why Choose Dynamic */}
      {/* About Section */}
      <section className="py-5 about-dynamic bg-light">
        <div className="container p-5">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-md-6 mb-4 mb-md-0">
              <img
                src="https://media.istockphoto.com/id/2190971888/photo/social-media-in-motion-smartphone-with-floating-graphics-emerging-from-the-screen-3d-rendering.webp?a=1&b=1&s=612x612&w=0&k=20&c=njF5558PVxzBL4xp0WusIKu-PiKDLI7Vm8lhHh1dtL0="
                alt="Dynamic Website"
                className="img-fluid  about-img"
                data-aos="fade-right"
                style={{ maxHeight: "500px" }}
              />
            </div>

            {/* Right Content */}
            <div className="col-md-6" data-aos="fade-left">
              <h2 className="fw-bold about-title text-primary mb-3">
                Why Choose Dynamic Websites?
              </h2>
              <p className="about-text">
                Dynamic websites bring your business to life with interactivity,
                database integration, and CMS support. They are designed to grow
                with your business and keep users engaged.
              </p>

              <ul className="list-unstyled mt-4">
                <li className="d-flex align-items-center mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Interactive & user-friendly
                </li>
                <li className="d-flex align-items-center mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  CMS integration for easy content management
                </li>
                <li className="d-flex align-items-center mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  E-commerce & secure online transactions
                </li>
                <li className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Scalable & customizable for future growth
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-5" id="services">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            Our Dynamic Website Services
          </h2>
          <div className="row g-4">
            {/* Database Integration */}
            <div className="col-md-4">
              <div
                className="glass-card text-center h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <div className="icon-circle">
                  <FaDatabase />
                </div>
                <h5 className="mt-3">Database Integration</h5>
                <p>
                  Connect your website with MySQL, MongoDB, or other databases
                  for dynamic content management.
                </p>
              </div>
            </div>

            {/* Backend Development */}
            <div className="col-md-4">
              <div
                className="glass-card text-center h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <div className="icon-circle">
                  <FaServer />
                </div>
                <h5 className="mt-3">Backend Development</h5>
                <p>
                  Robust backend systems for smooth data flow and secure web
                  applications.
                </p>
              </div>
            </div>

            {/* E-Commerce Solutions */}
            <div className="col-md-4">
              <div
                className="glass-card text-center h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <div className="icon-circle">
                  <FaShoppingCart />
                </div>
                <h5 className="mt-3">E-Commerce Solutions</h5>
                <p>
                  Full-featured online stores with secure payment gateways and
                  product management.
                </p>
              </div>
            </div>

            {/* Responsive Design */}
            <div className="col-md-4">
              <div
                className="glass-card text-center h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <div className="icon-circle">
                  <FaMobileAlt />
                </div>
                <h5 className="mt-3">Responsive Design</h5>
                <p>
                  Websites that work seamlessly on mobile, tablet, and desktop
                  devices.
                </p>
              </div>
            </div>

            {/* CMS Integration */}
            <div className="col-md-4">
              <div
                className="glass-card text-center h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <div className="icon-circle">
                  <FaCode />
                </div>
                <h5 className="mt-3">CMS Integration</h5>
                <p>
                  Manage content easily with WordPress, Joomla, or custom CMS
                  solutions.
                </p>
              </div>
            </div>

            {/* Scalable & Secure */}
            <div className="col-md-4">
              <div
                className="glass-card text-center h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <div className="icon-circle">
                  <FaRocket />
                </div>
                <h5 className="mt-3">Scalable & Secure</h5>
                <p>
                  Dynamic websites built to scale with your business and ensure
                  top-level security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-5" id="development-process">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Our Development Process</h2>
          <div className="row text-center">
            {[
              {
                step: "1",
                title: "Requirement Analysis",
                text: "Understanding your business goals and technical requirements.",
              },
              {
                step: "2",
                title: "UI/UX Design",
                text: "Designing intuitive, interactive user interfaces.",
              },
              {
                step: "3",
                title: "Backend & Frontend",
                text: "Building secure, dynamic, and responsive applications.",
              },
              {
                step: "4",
                title: "Deployment & Maintenance",
                text: "Launch and provide continuous support & updates.",
              },
            ].map((item, idx) => (
              <div className="col-md-3 mb-4" key={idx}>
                <div className="step-card p-4 shadow-sm" data-step={item.step}>
                  <h5 className="fw-bold">{item.title}</h5>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section my-5 text-center" data-aos="zoom-in">
        <div className="container">
          <h3 className="cta-title fw-bold d-flex justify-content-center align-items-center gap-2">
            <FaGlobe className="text-primary" /> Get Your Dynamic Website Today
          </h3>
          <p className="cta-subtitle mt-3">
            Let’s build a powerful, interactive website that grows with your
            business.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}

export default DynamicWebsite;
