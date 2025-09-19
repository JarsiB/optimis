import React from "react";
import "./DomainTransfer.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPercent, // for discounts
  faShield, // for security/privacy
  faUserTie, // for professional support
  faRocket, // for fast/reliable
} from "@fortawesome/free-solid-svg-icons";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const DomainTransfer = () => {
 useEffect(() => {
   AOS.init({
     duration: 1000,
     once: true,
   });
 }, []);
    
  return (
    <div className="domain-transfer-page">
      {/* Hero Section */}
      <section className="transfer-hero text-white text-center d-flex align-items-center mt-5">
        <div className="container mt-5" data-aos="zoom-in">
          <h1
            className="display-3 fw-bold mb-3 animate__animated animate__fadeInDown"
            style={{ color: "#facc15" }}
          >
            Transfer Your Domain with Ease 🚀
          </h1>
          <p
            className="mb-4 animate__animated animate__fadeInUp"
            style={{ fontSize: "1.75rem" }} // ~28px
          >
            Move your domain to us for <strong>better pricing</strong>,{" "}
            <strong>24/7 support</strong>, and <strong>powerful tools</strong>.
          </p>

          <button className="btn btn-lg fw-bold start-transfer">
            Start Transfer Now
          </button>
        </div>
      </section>

      <section className="py-5 bg-light mt-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div
              className="col-md-6 mb-4 mb-md-0 text-center"
              data-aos="zoom-in"
            >
              <img
                src="https://www.domainsearchall.com/guides/wp-content/uploads/2024/11/best-practices-for-domain-transfer.jpg"
                alt="Domain Transfer"
                className="img-fluid rounded-3 shadow-lg"
              />
            </div>

            {/* Right Content */}
            <div className="col-md-6" data-aos="fade-left">
              <h2 className="fw-bold mb-4" style={{ color: "#12c2c2ff" }}>
                Why Transfer Your Domain?
              </h2>
              <p className="text-muted fs-5 mb-4">
                Transferring your domain doesn’t have to be complicated. Our
                <strong> streamlined process </strong> keeps your website and
                email online without interruptions. Enjoy{" "}
                <strong>lower renewal fees</strong>,{" "}
                <strong>
                  24/7 expert support</strong>, and a{" "}
                <strong>powerful control panel</strong>.
              </p>

              <ul className="list-unstyled fs-5">
                <li className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon
                    icon={faPercent}
                    size="lg"
                    className="me-3"
                    style={{ color: "#12c2c2ff" }}
                  />
                  Save up to <strong>30% on renewals</strong>
                </li>
                <li className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon
                    icon={faShield}
                    size="lg"
                    className="me-3"
                    style={{ color: "#12c2c2ff" }}
                  />
                  Free <strong>WHOIS Privacy Protection</strong>
                </li>
                <li className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon
                    icon={faUserTie}
                    size="lg"
                    className="me-3"
                    style={{ color: "#12c2c2ff" }}
                  />
                  <strong>24/7 Expert</strong> Support
                </li>
                <li className="d-flex align-items-center mb-3">
                  <FontAwesomeIcon
                    icon={faRocket}
                    size="lg"
                    className="me-3"
                    style={{ color: "#12c2c2ff" }}
                  />
                  Fast & <strong>Reliable Transfers</strong>
                </li>
              </ul>

              <button
                className="btn btn-lg fw-bold mt-3 px-4 py-2"
                style={{ backgroundColor: "#12c2c2ff", color: "#fff" }}
              >
                Start Your Transfer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Left Side Content */}
            <div className="col-lg-6">
              <h5
                className="text-uppercase  fw-bold mb-2"
                style={{ color: "#12c2c2ff" }}
              >
                Domain Management
              </h5>
              <h2 className="fw-bold mb-4">Benefits of Domain Transfer</h2>
              <p className="text-muted mb-4">
                Move your domain in just a few simple steps. It’s fast, secure,
                and hassle-free. Enjoy complete control of your domains in one
                place.
              </p>

              {/* Step 1 */}
              <div
                className="bg-white shadow-sm rounded-3 p-3 mb-3 d-flex align-items-center"
                data-aos="fade-left"
              >
                <div className=" fs-3 me-3" style={{ color: "#12c2c2ff" }}>
                  <i className="bi bi-unlock"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Unlock Domain</h5>
                  <p className="text-muted mb-0">
                    Unlock your domain at your current registrar.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div
                className="bg-white shadow-sm rounded-3 p-3 mb-3 d-flex align-items-center"
                data-aos="fade-left"
              >
                <div className=" fs-3 me-3" style={{ color: "#12c2c2ff" }}>
                  <i className="bi bi-key"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Get Authorization Code</h5>
                  <p className="text-muted mb-0">
                    Request the EPP/Auth code from your current provider.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div
                className="bg-white shadow-sm rounded-3 p-3 mb-3 d-flex align-items-center"
                data-aos="fade-left"
              >
                <div className="fs-3 me-3" style={{ color: "#12c2c2ff" }}>
                  <i className="bi bi-file-earmark-text"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Enter Details</h5>
                  <p className="text-muted mb-0">
                    Provide your domain name and authorization code.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div
                className="bg-white shadow-sm rounded-3 p-3 d-flex align-items-center"
                data-aos="fade-left"
              >
                <div className=" fs-3 me-3" style={{ color: "#12c2c2ff" }}>
                  <i className="bi bi-check-circle"></i>
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Confirm Transfer</h5>
                  <p className="text-muted mb-0">
                    Approve the transfer email and your domain will be
                    successfully moved!
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side Image */}
            <div className="col-lg-6 text-center" data-aos="zoom-in">
              <img
                src="http://www.pngmart.com/files/7/Domain-PNG-Transparent-Image.png"
                alt="Domain Transfer"
                className="img-fluid "
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Transfer With Us */}
      <section className="py-5" style={{ background: "#f8f9fa" }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-5" style={{ color: "#12c2c2ff" }}>
            Why Transfer With Us?
          </h2>
          <div className="row g-4">
            {/* Card 1 */}
            {/* Card 1 */}
            <div className="col-md-3">
              <div
                className="benefit-card shadow rounded-4 overflow-hidden "
                style={{ minHeight: "350px" }}
                data-aos="fade-left"
              >
                <div className="benefit-top orange d-flex align-items-center justify-content-center">
                  <i className="bi bi-piggy-bank-fill fs-1 text-white"></i>
                </div>
                <div className="benefit-body p-3">
                  <h5 className="fw-bold">Lower Renewal Pricing</h5>
                  <p className="text-muted small">
                    Save up to 30% on yearly renewals.
                  </p>
                  <span className="badge rounded-pill px-3 py-2 benefit-badge orange">
                    SAVE
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-md-3">
              <div
                className="benefit-card shadow rounded-4 overflow-hidden h-100"
                data-aos="fade-left"
              >
                <div className="benefit-top purple d-flex align-items-center justify-content-center">
                  <i className="bi bi-shield-lock fs-1 text-white"></i>
                </div>
                <div className="benefit-body p-3">
                  <h5 className="fw-bold">Secure & Reliable</h5>
                  <p className="text-muted small">
                    DNS security + free WHOIS privacy.
                  </p>
                  <span className="badge rounded-pill px-3 py-2 benefit-badge purple">
                    SECURE
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-md-3">
              <div
                className="benefit-card shadow rounded-4 overflow-hidden h-100"
                data-aos="fade-left"
              >
                <div className="benefit-top blue d-flex align-items-center justify-content-center">
                  <i className="bi bi-headset fs-1 text-white"></i>
                </div>
                <div className="benefit-body p-3">
                  <h5 className="fw-bold">24/7 Support</h5>
                  <p className="text-muted small">
                    Our team is available anytime.
                  </p>
                  <span className="badge rounded-pill px-3 py-2 benefit-badge blue">
                    SUPPORT
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="col-md-3">
              <div
                className="benefit-card shadow rounded-4 overflow-hidden h-100"
                data-aos="fade-left"
              >
                <div className="benefit-top green d-flex align-items-center justify-content-center">
                  <i className="bi bi-rocket-takeoff fs-1 text-white"></i>
                </div>
                <div className="benefit-body p-3">
                  <h5 className="fw-bold">Fast Transfers</h5>
                  <p className="text-muted small">
                    Complete in just a few easy steps.
                  </p>
                  <span className="badge rounded-pill px-3 py-2 benefit-badge green">
                    FAST
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-5" style={{ background: "#f8f9fa" }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-5" style={{ color: "#12c2c2ff" }}>
            Domain Transfer Pricing
          </h2>
          <div className="row g-4 justify-content-center">
            {/* .com Card */}
            <div className="col-md-3">
              <div
                className="card h-100 shadow-sm border-0"
                style={{ borderRadius: "20px", background: "#e3f2fd" }}
                data-aos="fade-up"
                data-aos-anchor-placement="bottom-bottom"
              >
                <div className="card-body p-4 d-flex flex-column align-items-center">
                  <i className="bi bi-globe2 fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold mb-2">.com</h5>
                  <p className="fs-5 fw-bold text-primary mb-2">$9.99 / yr</p>
                  <p className="text-muted mb-4 text-center">
                    Most popular globally. Ideal for businesses and personal
                    projects.
                  </p>
                  <button className="btn btn-primary w-100 rounded-pill">
                    Transfer Now
                  </button>
                </div>
              </div>
            </div>

            {/* .in Card */}
            <div className="col-md-3">
              <div
                className="card h-100 shadow-lg border-0"
                style={{
                  borderRadius: "20px",
                  background: "linear-gradient(135deg, #d4edda, #c3e6cb)",
                }}
                data-aos="fade-up"
                data-aos-anchor-placement="bottom-bottom"
              >
                <div className="card-body p-4 d-flex flex-column align-items-center">
                  <i className="bi bi-geo-alt-fill fs-1 text-success mb-3"></i>
                  <h5 className="fw-bold mb-2">.in</h5>
                  <p className="fs-5 fw-bold text-success mb-2">$6.99 / yr</p>
                  <p className="text-muted mb-4 text-center">
                    Ideal for Indian businesses. Locally trusted and affordable.
                  </p>
                  <button className="btn btn-success w-100 rounded-pill">
                    Transfer Now
                  </button>
                </div>
              </div>
            </div>

            {/* .org Card */}
            <div className="col-md-3">
              <div
                className="card h-100 shadow-sm border-0"
                style={{ borderRadius: "20px", background: "#f8d7da" }}
                data-aos="fade-up"
                data-aos-anchor-placement="bottom-bottom"
              >
                <div className="card-body p-4 d-flex flex-column align-items-center">
                  <i className="bi bi-building fs-1 text-danger mb-3"></i>
                  <h5 className="fw-bold mb-2">.org</h5>
                  <p className="fs-5 fw-bold text-danger mb-2">$7.99 / yr</p>
                  <p className="text-muted mb-4 text-center">
                    Perfect for NGOs and organizations. Build trust online.
                  </p>
                  <button className="btn btn-danger w-100 rounded-pill">
                    Transfer Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <h2
            className="fw-bold text-center mb-5"
            style={{ color: "#12c2c2ff" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="accordion" id="faqAccordion">
            {/* FAQ 1 */}
            <div
              className="accordion-item mb-3 shadow-sm border-0"
              style={{ borderRadius: "15px", overflow: "hidden" }}
              data-aos="zoom-in"
            >
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button bg-white text-dark d-flex align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq1"
                  aria-expanded="true"
                  aria-controls="faq1"
                >
                  <i className="bi bi-clock-history me-2 fs-5 text-primary"></i>
                  How long does a domain transfer take?
                </button>
              </h2>
              <div
                id="faq1"
                className="accordion-collapse collapse show"
                aria-labelledby="headingOne"
              >
                <div className="accordion-body bg-light">
                  Most domain transfers are completed within 5–7 days.
                </div>
              </div>
            </div>

            {/* FAQ 2 */}
            <div
              className="accordion-item mb-3 shadow-sm border-0"
              style={{ borderRadius: "15px", overflow: "hidden" }}
              data-aos="zoom-in"
            >
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button collapsed bg-white text-dark d-flex align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq2"
                  aria-expanded="false"
                  aria-controls="faq2"
                >
                  <i className="bi bi-envelope-check me-2 fs-5 text-success"></i>
                  Will my website/email stop working during transfer?
                </button>
              </h2>
              <div
                id="faq2"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
              >
                <div className="accordion-body bg-light">
                  No. Your website and email will keep running without
                  interruptions.
                </div>
              </div>
            </div>

            {/* FAQ 3 */}
            <div
              className="accordion-item mb-3 shadow-sm border-0"
              style={{ borderRadius: "15px", overflow: "hidden" }}
              data-aos="zoom-in"
            >
              <h2 className="accordion-header" id="headingThree">
                <button
                  className="accordion-button collapsed bg-white text-dark d-flex align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq3"
                  aria-expanded="false"
                  aria-controls="faq3"
                >
                  <i className="bi bi-person-check me-2 fs-5 text-warning"></i>
                  Do I need technical knowledge?
                </button>
              </h2>
              <div
                id="faq3"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
              >
                <div className="accordion-body bg-light">
                  Not at all. Our support team will guide you step by step.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="transfer-cta py-5 text-center text-white">
        <div className="container">
          <h3 className="fw-bold mb-3">Ready to Switch?</h3>
          <p className="fs-5">
            Join thousands of businesses that trust us with their domains.
          </p>
          <button className="btn btn-lg fw-bold start-transfer">
            🚀 Transfer My Domain
          </button>
        </div>
      </section> */}

      <section className="cta-section py-5 text-center text-white mt-5 mb-4">
        <div className="container" data-aos="zoom-in">
          <h3 className="fw-bold cta-title">Ready to Switch?</h3>
          <p className="cta-subtitle mt-3">
            Join thousands of businesses that trust us with their domains.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default DomainTransfer;
