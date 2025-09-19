import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Components/Trade.css";  
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";  

const TrademarkPage = () => {
     useEffect(() => {
       AOS.init({
         duration: 1000,
         once: true,
       });
     }, []);
  return (
    <div className="trademark-page">
      {/* Hero Section */}
      <section
        className="trademark-hero d-flex align-items-center text-center text-white"
        style={{
          backgroundImage: `url('t1.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "90vh",
        }}
      >
        <div className="container">
          <h1
            className="display-4 fw-bold trademark-hero-title"
            style={{ color: "#fcd34d" }}
            data-aos="zoom-in"
          >
            Trademark Registration
          </h1>
          <p className="lead trademark-hero-subtitle" data-aos="zoom-in">
            Protect your brand, logo, and name. Ensure legal rights and prevent
            unauthorized use.
          </p>
          <a
            href="#contact"
            className="btn btn-warning btn-lg mt-3 trademark-hero-btn"
            data-aos="zoom-in"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5 bg-light trademark-about">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Image */}
            <div className="col-md-6 mb-4" data-aos="zoom-in">
              <img
                src="https://blog.ipleaders.in/wp-content/uploads/2021/07/What-to-do-when-your-trademark-is-similar-to-one-that-is-registered.jpg"
                className="img-fluid rounded shadow trademark-about-img"
              />
            </div>

            {/* Right Side Content */}
            <div className="col-md-6 trademark-about-content">
              <h2
                className="fw-bold mb-3 trademark-about-title"
                data-aos="fade-left"
              >
                What is a Trademark?
              </h2>
              <p
                className="text-muted trademark-about-text "
                style={{ fontSize: "1.1rem" }}
                data-aos="fade-left"
              >
                A <strong>trademark</strong> is a symbol, logo, name, or slogan
                that distinguishes your goods or services from others.
                Registering your trademark gives you exclusive rights to use it
                and prevents others from copying or misusing your brand
                identity.
              </p>

              <h5
                className="fw-semibold mt-4 mb-3 trademark-about-subtitle"
                data-aos="fade-left"
              >
                Key Benefits:
              </h5>
              <ul
                className="list-unstyled trademark-about-list"
                data-aos="fade-left"
              >
                <li>✔ Exclusive rights to your brand, logo, or name</li>
                <li>✔ Legal protection against unauthorized use</li>
                <li>✔ Increases brand value and trustworthiness</li>
                <li>✔ Allows licensing and commercialization of your brand</li>
              </ul>

              <p
                className="text-muted mt-3 trademark-about-text"
                style={{ fontSize: "1.1rem" }}
                data-aos="fade-left"
              >
                Trademark registration safeguards your business identity,
                ensures recognition, and strengthens your intellectual property
                portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Register Section */}
      <section className="py-5 trademark-who-can-register">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 trademark-who-title" data-aos="zoom-in">
            Who Can Register a Trademark?
          </h2>
          <p
            className="text-muted mb-5 fs-5 trademark-who-text"
            data-aos="fade-left"
          >
            Businesses, startups, and individuals can register trademarks for
            products, services, or brand logos.
          </p>

          <div className="row g-4 justify-content-center">
            {[
              { title: "Companies & Startups", icon: "bi-building" },
              { title: "Product Brands", icon: "bi-bag-check" },
              { title: "Service Providers", icon: "bi-briefcase" },
              { title: "Creative Entrepreneurs", icon: "bi-lightbulb" },
            ].map((item, idx) => (
              <div key={idx} className="col-lg-3 col-sm-6" data-aos="zoom-in">
                <div className="trademark-tilt-card h-100 text-center">
                  <div className="trademark-feature-icon mx-auto mb-3">
                    <i className={`bi ${item.icon} fs-2`}></i>
                  </div>
                  <h5 className="fw-bold trademark-feature-title">
                    {item.title}
                  </h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-5 trademark-benefits">
        <div className="container">
          <h2 className="fw-bold text-center mb-5 trademark-benefits-title">
            Benefits of Trademark Registration
          </h2>

          <div className="row g-4 align-items-start">
            {/* Left Column: List of benefits */}
            <div className="col-md-6">
              {[
                {
                  title: "Brand Protection",
                  desc: "Prevent others from using your brand name or logo.",
                  icon: "bi-shield-check",
                },
                {
                  title: "Legal Rights",
                  desc: "Enforce your rights in court if someone copies your trademark.",
                  icon: "bi-award",
                },
                {
                  title: "Market Recognition",
                  desc: "Establish trust and credibility with your customers.",
                  icon: "bi-award",
                },
                {
                  title: "Business Expansion",
                  desc: "License or franchise your brand confidently.",
                  icon: "bi-globe2",
                },
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className={`trademark-benefit-item d-flex align-items-start gap-4 mb-4 ${
                    idx % 2 === 0 ? "ms-md-4" : ""
                  }`}
                >
                  <div
                    className="trademark-benefit-icon d-flex align-items-center justify-content-center"
                    data-aos="fade-left"
                  >
                    <i className={`bi ${benefit.icon} fs-2`}></i>
                  </div>
                  <div className="trademark-benefit-text text-start">
                    <h5 className="fw-bold mb-1" data-aos="fade-left">
                      {benefit.title}
                    </h5>
                    <p className="text-muted mb-0" data-aos="fade-left">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Single Image */}
            <div className="col-md-6 text-center" data-aos="zoom-in">
              <img
                src="http://dptaxexperts.com/images/trademark.jpg"
                alt="Trademark Illustration"
                className="img-fluid rounded trademark-benefits-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5 trademark-faq">
        <div className="container">
          <h2 className="fw-bold text-center mb-5 trademark-faq-title">
            Frequently Asked Questions
          </h2>
          <div className="accordion" id="faqAccordion">
            {[
              {
                q: "How long is a trademark valid?",
                a: "Trademarks are valid for 10 years from the date of registration and can be renewed indefinitely.",
              },
              {
                q: "Can I register a logo or brand name?",
                a: "Yes, both logos and brand names are eligible for trademark registration.",
              },
              {
                q: "Is international protection available?",
                a: "Yes, through international treaties like the Madrid Protocol, you can protect your trademark globally.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="accordion-item trademark-faq-item"
                data-aos="zoom-in"
              >
                <h2 className="accordion-header" id={`heading${idx}`}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse${idx}`}
                  >
                    {faq.q}
                  </button>
                </h2>
                <div
                  id={`collapse${idx}`}
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}

      <section className="cta-section py-5 text-center text-white mb-4">
        <div className="container" data-aos="zoom-in">
          <h3 className="fw-bold cta-title"> Protect Your Brand Today</h3>
          <p className="cta-subtitle mt-3">
            Register your trademark and secure your business identity legally.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default TrademarkPage;
