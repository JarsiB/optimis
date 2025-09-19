
import React from "react";
import {
  FaShoppingCart,
  FaLock,
  FaMobileAlt,
  FaChartLine,
  FaUsers,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";
import "../Components/Ecommerce.css";
import { FaGlobe } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";


export default function EcommercePage() {
  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true, 
    });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <header className="ecommerce-hero d-flex align-items-center text-center text-white">
        <div className="container">
          <h1 className="hero-title fw-bold">
            Launch Your <span className="highlight">E-Commerce</span> Store
          </h1>
          <p className="hero-subtitle mt-3">
            Professional, scalable, and user-friendly online stores to grow your
            business 24/7.
          </p>
          <a href="#services" className="hero-btn mt-4">
            Explore Services
          </a>
        </div>
      </header>

      {/* About Section */}
      <section className="about-section py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-md-6 mb-4 mb-md-0" data-aos="zoom-in">
              <img
                src="https://media.istockphoto.com/id/2207271217/photo/optimization-of-procurement-or-purchasing-product-order-for-online-shopping-and-service.webp?a=1&b=1&s=612x612&w=0&k=20&c=P_y-L-YouyqzohO1ni94GlzDouI_VO11JVfX4zMW42c="
                alt="Ecommerce"
                className="img-fluid rounded-4 shadow"
              />
            </div>

            {/* Right Content */}
            <div className="col-md-6" data-aos="fade-left">
              <h2 className="fw-bold section-title mb-3">
                Why Choose <span className="highlight">E-Commerce?</span>
              </h2>
              <p className="text-muted">
                An online store isn’t just a website — it’s your digital shop
                front, open 24/7. With the right design and tools, you can:
              </p>

              <ul className="about-list">
                <li>
                  <FaGlobe className="about-icon" /> Reach global customers
                  instantly
                </li>
                <li>
                  <FaLock className="about-icon" /> Accept secure, trusted
                  payments
                </li>
                <li>
                  <FaMobileAlt className="about-icon" /> Deliver mobile-first
                  experiences
                </li>
                <li>
                  <FaChartLine className="about-icon" /> Scale with powerful
                  analytics
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* E-Commerce Details Section */}
      <section className="details-section py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Content */}
            <div className="col-lg-6 mb-4 mb-lg-0 details-content">
              <h2 className="fw-bold mb-3">
                Powering Businesses with{" "}
                <span className="highlight">E-Commerce</span>
              </h2>
              <p>
                E-Commerce has transformed the way businesses operate. From
                small startups to global enterprises, online stores are now the
                backbone of modern retail. A well-built e-commerce website
                allows you to showcase products, engage customers, and sell 24/7
                without boundaries.
              </p>
              <p>
                Whether you need a simple online shop or a complex marketplace,
                e-commerce platforms make it possible to:
              </p>
              <ul className="details-list" style={{ listStyle: "none" }}>
                <li>Seamless online shopping experiences</li>
                <li> Secure multiple payment methods</li>
                <li> Automated inventory & order management</li>
                <li> Customer insights with analytics</li>
              </ul>
              <p className="mt-3">
                With the right design, technology, and strategy, your e-commerce
                website can scale globally and provide unmatched convenience to
                customers.
              </p>
            </div>

            {/* Right Side Image */}
            <div className="col-lg-6 text-center" data-aos="zoom-in">
              <img
                src="https://images.unsplash.com/photo-1688561808434-886a6dd97b8c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZSUyMGNvbW1lcmNlfGVufDB8fDB8fHww"
                alt="E-Commerce Details"
                className="img-fluid details-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-5 ecommerce-services text-center">
        <div className="container">
          <h2 className="fw-bold section-title">
            Our E-Commerce Website Services
          </h2>
          <p className="text-muted mb-5 section-subtitle">
            From design to deployment — we help you build an online store that
            works for your business.
          </p>

          <div className="row g-4">
            <div
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="service-card">
                <FaShoppingCart className="service-icon" />
                <h5 className="fw-bold mt-3">Custom Stores</h5>
                <p>Unique online shops tailored to your brand identity.</p>
              </div>
            </div>

            <div
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="service-card">
                <FaLock className="service-icon" />
                <h5 className="fw-bold mt-3">Secure Payments</h5>
                <p>Integrations with PayPal, Stripe, Razorpay, and more.</p>
              </div>
            </div>

            <div
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="service-card">
                <FaMobileAlt className="service-icon" />
                <h5 className="fw-bold mt-3">Mobile-First Design</h5>
                <p>Responsive, app-like shopping on any device.</p>
              </div>
            </div>

            <div
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="service-card">
                <FaChartLine className="service-icon" />
                <h5 className="fw-bold mt-3">Analytics & SEO</h5>
                <p>Track growth and optimize your store for success.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold section-title">How It Works</h2>
          <p className="text-muted mb-5">
            A simple 3-step process to launch your dream store.
          </p>
          <div className="row g-4">
            <div className="col-md-4" data-aos="fade-right">
              <div className="step-card p-4 shadow-sm h-100">
                <FaUsers className="step-icon" />
                <h5 className="fw-bold mt-3">1. Plan</h5>
                <p>We analyze your goals, audience, and business needs.</p>
              </div>
            </div>
            <div className="col-md-4" data-aos="fade-right">
              <div className="step-card p-4 shadow-sm h-100">
                <FaRocket className="step-icon" />
                <h5 className="fw-bold mt-3">2. Build</h5>
                <p>Our team designs & develops your online store.</p>
              </div>
            </div>
            <div className="col-md-4" data-aos="fade-right">
              <div className="step-card p-4 shadow-sm h-100">
                <FaHeadset className="step-icon" />
                <h5 className="fw-bold mt-3">3. Support</h5>
                <p>We provide ongoing updates, support, and growth tools.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* Testimonials Section */}
      {/* Testimonials Section - Timeline Style */}
      <section className="testimonials-timeline py-5">
        <div className="container">
          <h2 className="fw-bold section-title text-center mb-5">
            What Clients Say About Us
          </h2>
          <div className="timeline">
            <div className="timeline-item left">
              <div className="timeline-content" data-aos="fade-right">
                <p>
                  “Working with this team was effortless. They transformed my
                  idea into a professional online store that runs flawlessly.”
                </p>
                <h6 className="fw-bold mt-3">— Priya Sharma</h6>
                {/* <small className="text-muted">Fashion Entrepreneur</small> */}
              </div>
            </div>

            <div className="timeline-item right">
              <div className="timeline-content" data-aos="fade-left">
                <p>
                  “I was impressed by their speed and creativity. The website is
                  secure, mobile-friendly, and already boosting my sales.”
                </p>
                <h6 className="fw-bold mt-3">— James Wilson</h6>
                {/* <small className="text-muted">Electronics Store Owner</small> */}
              </div>
            </div>

            <div className="timeline-item left">
              <div className="timeline-content" data-aos="fade-right">
                <p>
                  “Their support didn’t stop at launch. They continue to guide
                  us with updates and analytics. Highly recommended!”
                </p>
                <h6 className="fw-bold mt-3">— Ayesha Khan</h6>
                {/* <small className="text-muted">Startup Founder</small> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-center text-white mt-5 mb-5">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Launch Your Store?</h2>
          <p className="mb-4">
            Get in touch with us today and start your e-commerce journey.
          </p>
          <a href="#contact" className="hero-btn">
            Get Started
          </a>
        </div>
      </section>
    </div>
  );
}
