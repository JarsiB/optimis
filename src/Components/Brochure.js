import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaRocket, FaFileAlt, FaStar, FaCheckCircle } from "react-icons/fa";
import "../Components/brochure.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Brochure() {
  useEffect(() => {
      AOS.init({
        duration: 1000, 
        once: true,
      });
    }, []);
  return (
    <div className="brochure-page">
      {/* Hero Section with Background Image */}
      <header className="brochure-hero text-white d-flex align-items-center">
        <div className="container text-center" data-aos="zoom-in">
          <h1 className="hero-title" style={{ color: "#facc15" }}>
            Your Business, Perfectly Presented
          </h1>
          <p className="hero-subtitle">
            A creative and professional way to highlight your services,
            products, and vision with impact.
          </p>
        </div>
      </header>

      {/* What is Brochure */}
      <section className="py-5 section-what">
        <div className="container">
          <div className="row align-items-center">
            {/* Image Left */}
            <div
              className="col-lg-6 mb-4 mb-lg-0 text-center"
              data-aos="zoom-in"
            >
              <img
                src="https://www.pngkey.com/png/full/824-8241382_corporate-brochure-mockup-graphic-design.png"
                alt="Corporate Brochure"
                className="img-fluid w-100 what-img"
              />
            </div>
            {/* Content Right */}
            <div className="col-lg-6">
              <h2 className="section-heading" style={{ color: "#faae15ff" }}>
                <FaFileAlt className="me-2 " />
                Brochures as a Marketing Tool
              </h2>
              <p className="section-text" data-aos="fade-left">
                A brochure is more than just a folded piece of paper – it is a
                powerful marketing tool that allows businesses to showcase their
                strengths in a clear, professional, and visually appealing
                format. Whether you’re introducing a new product, highlighting
                your services, or sharing your company story, brochures help
                create an immediate impact.
              </p>
              <p className="section-text" data-aos="fade-left">
                Unlike digital ads that vanish quickly, a brochure provides a
                tangible, lasting impression that clients can carry, revisit,
                and share. Its design flexibility allows brands to creatively
                represent themselves and build trust with their target audience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Brochure is Used */}
      <section className="py-5 section-why">
        <div className="container text-center">
          <h2
            className="section-heading-alt mb-4"
            style={{ color: "#faae15ff" }}
          >
            Why Brochure is Used?
          </h2>
          <p className="section-subtext mb-5">
            Brochures are powerful tools to build trust, promote services, and
            leave a long-lasting impression.
          </p>

          <div className="why-wrapper">
            {/* SVG Line Path */}
            <svg
              className="why-line"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 300"
              preserveAspectRatio="none"
            >
              <path
                d="M 100 150 
                 C 300 50, 500 250, 700 150 
                 S 1100 250, 1200 150"
                stroke="#ccc"
                strokeWidth="2"
                strokeDasharray="6 6"
                fill="transparent"
              />
            </svg>

            {/* Step 1 */}
            <div className="why-hex" data-aos="fade-up">
              <div className="why-content">
                <FaRocket className="why-icon text-warning" />
                <h5>Brand Awareness</h5>
                <p>Boost recognition and visibility among your audience.</p>
              </div>
              <span className="why-number">01</span>
            </div>

            {/* Step 2 */}
            <div className="why-hex" data-aos="fade-up" data-aos-delay="200">
              <div className="why-content">
                <FaFileAlt className="why-icon text-info" />
                <h5>Detailed Info</h5>
                <p>Showcase your services and offerings in depth.</p>
              </div>
              <span className="why-number">02</span>
            </div>

            {/* Step 3 */}
            <div className="why-hex" data-aos="fade-up" data-aos-delay="400">
              <div className="why-content">
                <FaStar className="why-icon text-success" />
                <h5>Professional Look</h5>
                <p>Strengthen credibility and build customer trust.</p>
              </div>
              <span className="why-number">03</span>
            </div>

            {/* Step 4 */}
            <div className="why-hex" data-aos="fade-up" data-aos-delay="600">
              <div className="why-content">
                <FaCheckCircle className="why-icon text-primary" />
                <h5>Long-Term Impact</h5>
                <p>A lasting reference material for clients to revisit.</p>
              </div>
              <span className="why-number">04</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-5 section-benefits">
        <div className="container">
          <div className="row align-items-center">
            {/* Content Left */}
            <div className="col-lg-6">
              <h2 className="section-heading" style={{ color: "#faae15ff" }}>
                Why Choose Our Brochure Design?
              </h2>
              <div className="benefits-detailed mt-3">
                <div className="benefit-item mb-4" data-aos="fade-left">
                  <h5>
                    <FaCheckCircle className="me-2 text-success" />
                    Tailored to Your Brand
                  </h5>
                  <p>
                    Every brochure is designed to reflect your company’s unique
                    personality, values, and objectives — ensuring your audience
                    connects instantly with your message.
                  </p>
                </div>
                <div className="benefit-item mb-4" data-aos="fade-left">
                  <h5>
                    <FaCheckCircle className="me-2 text-success" />
                    Engaging Visual Storytelling
                  </h5>
                  <p>
                    We don’t just fill pages with text — our designs combine
                    visuals, infographics, and smart layouts that guide readers
                    through your story with ease and impact.
                  </p>
                </div>
                <div className="benefit-item mb-4" data-aos="fade-left">
                  <h5>
                    <FaCheckCircle className="me-2 text-success" />
                    Balance of Creativity & Professionalism
                  </h5>
                  <p>
                    Whether you need a sleek corporate profile or a vibrant
                    promotional brochure, our team strikes the perfect balance
                    between creativity and professionalism.
                  </p>
                </div>
                <div className="benefit-item" data-aos="fade-left">
                  <h5>
                    <FaCheckCircle className="me-2 text-success" />
                    Cost-Effective with Lasting Value
                  </h5>
                  <p>
                    High-quality doesn’t have to mean expensive. Our brochures
                    are designed to deliver maximum impact while remaining
                    budget-friendly and reusable for multiple campaigns.
                  </p>
                </div>
              </div>
            </div>

            {/* Image Right */}
            <div className="col-lg-6 text-center" data-aos="zoom-in">
              <img
                src="https://www.seekpng.com/png/full/200-2002224_brochures-design-brochure-png.png"
                alt="Brochure Design"
                className="img-fluid w-100  benefits-img"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
