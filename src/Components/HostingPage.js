import React from "react";
import "../Components/HostingPage.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const HostingPage = () => {
 useEffect(() => {
   AOS.init({
     duration: 1000,
     once: true,
   });
 }, []);
  const plans = [
    {
      name: "Basic",
      price: "$4.99 / mo",
      features: [
        "1 Website",
        "50 GB SSD Storage",
        "Free SSL Certificate",
        "24/7 Support",
      ],
      buttonClass: "btn-outline-primary",
    },
    {
      name: "Standard",
      price: "$9.99 / mo",
      features: [
        "5 Websites",
        "150 GB SSD Storage",
        "Free Domain + SSL",
        "Priority Support",
      ],
      buttonClass: "btn-primary",
    },
    {
      name: "Premium",
      price: "$19.99 / mo",
      features: [
        "Unlimited Websites",
        "500 GB SSD Storage",
        "Free Domain + SSL",
        "Dedicated Support",
      ],
      buttonClass: "btn-outline-success",
    },
  ];

  const features = [
    {
      icon: "bi-speedometer2",
      title: "Fast Performance",
      desc: "Our hosting is optimized for speed with SSD storage and caching.",
    },
    {
      icon: "bi-shield-check",
      title: "Secure & Reliable",
      desc: "Free SSL, daily backups, and 99.9% uptime guarantee.",
    },
    {
      icon: "bi-people",
      title: "Expert Support",
      desc: "24/7 support from our hosting experts via chat, email, or call.",
    },
  ];

  const faqs = [
    {
      question: "How long does a domain transfer take?",
      answer: "Most domain transfers are completed within 5–7 days.",
    },
    {
      question: "Will my website/email stop working during transfer?",
      answer:
        "No. Your website and email will keep running without interruptions.",
    },
    {
      question: "Do I need technical knowledge?",
      answer: "Not at all. Our support team will guide you step by step.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-section py-5 text-center d-flex align-items-center mt-2"
        style={{
          backgroundImage: `url('https://img.freepik.com/premium-photo/3d-cloud-computing-hosting-technology-with-electronic-devices_843415-46.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "90vh",
          position: "relative",
        }}
      >
        {/* Overlay for readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0, 0, 0, 0.5)",
            zIndex: 1,
          }}
        ></div>

        <div
          className="container position-relative"
          style={{ zIndex: 2 }}
          data-aos="zoom-in"
        >
          <h1 className="display-4 fw-bold mb-3" style={{ color: "#fcd34d" }}>
            Reliable Web Hosting for Your Business
          </h1>
          <p className="fs-5 mb-4">
            Fast, secure, and easy hosting plans with 24/7 expert support.
          </p>
          <button
            className="btn btn-light btn-lg rounded-pill"
            style={{ backgroundColor: "#fcd34d" }}
          >
            Get Started
          </button>
        </div>
      </section>

      <section className="hosting-info py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-12 col-md-6 mb-4 mb-md-0" data-aos="zoom-in">
              <img
                src="https://hostingvictory.com/wp-content/uploads/2021/12/professional-web-hosting-1024x656.png"
                // src="https://cdn.prod.website-files.com/611c5611c7286822ba86a62c/65090360296e8d680c595e26_The%20Potential%20of%20Cloud%20Computing_%20Exploring%20the%20Advantages%20of%20Cloud-based%20Solutions_002.jpg"
                alt="Hosting Illustration"
                className="img-fluid "
              />
            </div>
            {/* Right Content */}
            <div className="col-12 col-md-6" data-aos="fade-left">
              <h3 className="fw-bold mb-3">
                Smart, Secure, and Scalable Hosting
              </h3>
              <p>
                Our hosting solutions are built for speed, security, and
                reliability. With SSD storage, automatic backups, free SSL
                certificates, and 24/7 support, your website will always perform
                at its best. Perfect for businesses, blogs, and online stores.
              </p>
              <p>
                Enjoy easy setup, one-click installations, and scalable plans
                that grow with your business. We handle the technical details,
                so you can focus on what matters most — running your website.
              </p>
              <button className="btn btn-primary rounded-pill mt-3">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        className="hero-section py-5 d-flex align-items-center mt-2"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.75), rgba(0,0,0,0.65)), url('HCCloud.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          color: "#fff",
          minHeight: "90vh",
          position: "relative",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 text-start" data-aos="fade-right">
              <h1 className="display-3 fw-bold mb-3">
                Premium <span style={{ color: "#0d6efd" }}>Cloud Hosting</span>
              </h1>
              <p className="lead text-light mb-4" style={{ maxWidth: "600px" }}>
                Secure, reliable, and optimized for performance. Power your
                business with hosting trusted by thousands worldwide.
              </p>

              <div className="d-flex gap-3 mb-5">
                <button className="btn btn-primary btn-lg px-4">
                  Get Started
                </button>
                <button className="btn btn-outline-light btn-lg px-4">
                  Learn More
                </button>
              </div>
            </div>

            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="row g-4">
                <div className="col-md-6">
                  <div
                    className="p-4 rounded shadow-lg h-100 card-feature"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      backdropFilter: "blur(6px)",
                      transition: "all 0.3s ease",
                    }}
                    data-aos="zoom-in"
                  >
                    <i className="bi bi-lightning-charge-fill fs-1 text-primary"></i>
                    <h4 className="fw-bold mt-3">Blazing Speed</h4>
                    <p className="small text-light mb-0">
                      Optimized servers delivering unmatched performance.
                    </p>
                  </div>
                </div>

                <div className="col-md-6 mt-md-5">
                  <div
                    className="p-4 rounded shadow-lg h-100 card-feature"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      backdropFilter: "blur(6px)",
                      transition: "all 0.3s ease",
                    }}
                    data-aos="zoom-in"
                  >
                    <i className="bi bi-shield-check fs-1 text-primary"></i>
                    <h4 className="fw-bold mt-3">Advanced Security</h4>
                    <p className="small text-light mb-0">
                      Protecting your data with enterprise-grade firewalls.
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div
                    className="p-4 rounded shadow-lg h-100 card-feature"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      backdropFilter: "blur(6px)",
                      transition: "all 0.3s ease",
                    }}
                    data-aos="zoom-in"
                  >
                    <i className="bi bi-globe fs-1 text-primary"></i>
                    <h4 className="fw-bold mt-3">Global Network</h4>
                    <p className="small text-light mb-0">
                      Data centers across 20+ regions worldwide.
                    </p>
                  </div>
                </div>

                <div className="col-md-6 mt-md-5">
                  <div
                    className="p-4 rounded shadow-lg h-100 card-feature"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      backdropFilter: "blur(6px)",
                      transition: "all 0.3s ease",
                    }}
                    data-aos="zoom-in"
                  >
                    <i className="bi bi-headset fs-1 text-primary"></i>
                    <h4 className="fw-bold mt-3">24/7 Support</h4>
                    <p className="small text-light mb-0">
                      Expert assistance whenever you need it.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hosting Plans */}
      {/* <section className="py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Our Hosting Plans</h2>
          <div className="row g-4">
            {plans.map((plan, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-4">
                <div
                  className="card h-100 shadow-sm border-0"
                  style={{ borderRadius: "15px" }}
                >
                  <div className="card-body d-flex flex-column">
                    <h5 className="fw-bold mb-3 text-center">{plan.name}</h5>
                    <p className="fs-4 fw-bold text-center mb-3">
                      {plan.price}
                    </p>
                    <ul className="list-unstyled mb-4">
                      {plan.features.map((f, i) => (
                        <li key={i} className="mb-2 d-flex align-items-center">
                          <i className="bi bi-check2-circle text-success me-2"></i>{" "}
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto text-center">
                      <button
                        className={`btn ${plan.buttonClass} w-100 rounded-pill`}
                      >
                        Get Started
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Features Section */}
      <section className="py-5 bg-light position-relative">
        <div className="container">
          {/* Heading */}
          <h2 className="fw-bold text-center mb-3 display-5" data-aos="zoom-in">
            Why{" "}
            <span className="text-gradient" data-aos="zoom-in">
              Choose Us?
            </span>
          </h2>
          <p className="text-center text-muted mb-5 fs-5">
            Powering your business with blazing-fast hosting, enterprise-grade
            security, and support you can trust.
          </p>

          {/* Stats */}
          <div className="row text-center mb-5">
            <div
              className="col-md-3"
              data-aos="fade-up"
              data-aos-duration="3000"
            >
              <h3 className="fw-bold text-gradient">99.9%</h3>
              <p className="text-muted">Uptime Guarantee</p>
            </div>
            <div
              className="col-md-3"
              data-aos="fade-up"
              data-aos-duration="3000"
            >
              <h3 className="fw-bold text-gradient">5000+</h3>
              <p className="text-muted">Websites Hosted</p>
            </div>
            <div
              className="col-md-3"
              data-aos="fade-up"
              data-aos-duration="3000"
            >
              <h3 className="fw-bold text-gradient">24/7</h3>
              <p className="text-muted">Expert Support</p>
            </div>
            <div
              className="col-md-3"
              data-aos="fade-up"
              data-aos-duration="3000"
            >
              <h3 className="fw-bold text-gradient">20+</h3>
              <p className="text-muted">Global Data Centers</p>
            </div>
          </div>

          <div
            className="row g-4"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            {features.map((feat, idx) => (
              <div key={idx} className="col-md-4">
                <div className="card-feature1 text-center p-4  h-100">
                  <div className="icon-glow mx-auto mb-3">
                    <i className={`bi ${feat.icon} fs-2`}></i>
                  </div>
                  <h5 className="fw-bold mb-2">{feat.title}</h5>
                  <p className="text-muted small">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <h2 className="fw-bold text-center mb-5">
            Frequently Asked Questions
          </h2>
          <div className="accordion" id="faqAccordion" data-aos="flip-left">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="accordion-item mb-3 shadow-sm border-0"
                style={{ borderRadius: "15px", overflow: "hidden" }}
              >
                <h2 className="accordion-header" id={`heading${idx}`}>
                  <button
                    className={`accordion-button ${
                      idx !== 0 ? "collapsed" : ""
                    } bg-white text-dark d-flex align-items-center`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#faq${idx}`}
                    aria-expanded={idx === 0 ? "true" : "false"}
                    aria-controls={`faq${idx}`}
                  >
                    <i className="bi bi-question-circle me-2 fs-5 text-primary"></i>
                    {faq.question}
                  </button>
                </h2>
                <div
                  id={`faq${idx}`}
                  className={`accordion-collapse collapse ${
                    idx === 0 ? "show" : ""
                  }`}
                  aria-labelledby={`heading${idx}`}
                >
                  <div className="accordion-body bg-light">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}

      <section
        className="cta-section py-5 text-center text-white mt-5 mb-5"
        data-aos="zoom-in"
      >
        <div className="container">
          <h3 className="fw-bold cta-title">
            {" "}
            Ready to Boost Your Website Performance?
          </h3>
          <p className="cta-subtitle mt-3">
            Get started with our reliable and secure hosting plans today. Join
            thousands of businesses worldwide who trust us for speed and uptime.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default HostingPage;
