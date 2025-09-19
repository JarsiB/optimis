import React from "react";
import "./DomainRegistration.css"; // custom styles
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const DomainRegistration = () => {
 useEffect(() => {
   AOS.init({
     duration: 1000,
     once: true,
   });
 }, []);
  return (
    <div>
      {/* Hero Section */}
      <section className=" herosection text-white text-center d-flex align-items-center">
        <div className="container">
          <h1
            className="display-2 fw-bold mb-3 animate__animated animate__fadeInDown"
            style={{ color: "#facc15" }}
            data-aos="zoom-in"
          >
            Domain Registration Services
          </h1>
          <p
            className="fs-4 mb-4 animate__animated animate__fadeInUp"
            data-aos="zoom-in"
          >
            Secure your perfect domain name today — build your brand’s online
            identity with confidence.
          </p>
          <button className="btn btn-lg  fw-bold  explore">Explore </button>
        </div>
      </section>

      {/* <div className="container my-5 domain-section">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0" style={{ height: "500px" }}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmoTS_i5KOPVQfgBoQa65VOSzALSC8plDp7tOB5rjx3d9P3Tzp"
              alt="Domain Registration"
              className="img-fluid domain-img"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="col-md-6">
            <h2 className="mb-3">Domain Registration Services</h2>
            <p>
              Your domain name is more than just a website address — it is the
              digital identity of your business. Just like people recognize
              shops by their name boards in the real world, your customers will
              recognize your trade, products, and services through your domain
              name in the online space.
            </p>
            <p>
              Choosing the right domain is not only about checking availability;
              it’s about branding, trust, and long-term growth. A strong and
              meaningful domain can instantly build brand recognition, improve
              your search engine visibility (SEO), and give customers the
              confidence to trust your business.
            </p>
            <p>
              It also allows you to create professional email addresses like{" "}
              <strong>info@yourbusiness.com</strong>, which adds to your
              credibility and sets you apart from competitors.
            </p>
            <p>
              When selecting a domain name, remember these golden rules: keep it
              short, simple, and easy to recall; use relevant keywords; avoid
              confusing numbers/special characters; and choose the right
              extension (.com, .in, .org, etc.). Most importantly, your domain
              should clearly reflect your brand identity and be memorable.
            </p>
            <button className="btn btn-primary mt-2">Register Now</button>
          </div>
        </div>
      </div> */}
      <section className=" bg-light pb-1" id="domain-transfer">
        <div className="container-fluid domain-section mb-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0" data-aos="zoom-in">
                <img
                  src="https://www.balasai.com/wp-content/uploads/2022/02/home-banner-img.png"
                  alt="Domain Transfer"
                  className="img-fluid "
                />
              </div>
              <div className="col-lg-6" data-aos="fade-left">
                <h2 className="mb-3">Domain Registration Services</h2>
                <p>
                  Your domain name is more than just a website address — it is
                  the digital identity of your business. Just like people
                  recognize shops by their name boards in the real world, your
                  customers will recognize your trade, products, and services
                  through your domain name in the online space.
                </p>
                <p>
                  Choosing the right domain is not only about checking
                  availability; it’s about branding, trust, and long-term
                  growth. A strong and meaningful domain can instantly build
                  brand recognition, improve your search engine visibility
                  (SEO), and give customers the confidence to trust your
                  business.
                </p>
                <p>
                  It also allows you to create professional email addresses like{" "}
                  <strong>info@yourbusiness.com</strong>, which adds to your
                  credibility and sets you apart from competitors.
                </p>
                <p>
                  When selecting a domain name, remember these golden rules:
                  keep it short, simple, and easy to recall; use relevant
                  keywords; avoid confusing numbers/special characters; and
                  choose the right extension (.com, .in, .org, etc.). Most
                  importantly, your domain should clearly reflect your brand
                  identity and be memorable.
                </p>
                <button className="btn btn-primary mt-2">Register Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-light" id="why-choose-us">
        <div className="container text-center">
          <h2
            className="display-5 fw-bold mb-3"
            style={{ color: "orangered" }}
            data-aos="zoom-in"
          >
            Why Choose Our Domain Services?
          </h2>
          <p className="fs-5 mb-5" data-aos="zoom-in">
            Simple, affordable, and transparent — no hidden costs, just trust.
          </p>

          <div className="row g-4 align-items-stretch">
            {/* Left Card */}
            <div className="col-md-3">
              <div
                className="feature-card-alt p-4 h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="center-center"
              >
                <div className="icon-circle mb-3 mx-auto">
                  <i className="bi bi-cash-coin fs-2"></i>
                </div>
                <h4 className="fw-bold mb-2">Upfront Pricing</h4>
                <p>No surprise renewal charges or hidden fees.</p>
              </div>
            </div>

            {/* Middle Highlighted Card */}
            <div className="col-md-6">
              <div
                className="feature-card-highlight p-5 h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="center-center"
              >
                <div className="icon-circle mb-3 mx-auto">
                  <i className="bi bi-globe2 fs-2"></i>
                </div>
                <h3 className="fw-bold mb-3">Wide Extensions</h3>
                <p className="fs-5">
                  Choose from <strong>.com</strong>, <strong>.in</strong>,{" "}
                  <strong>.net</strong>, <strong>.org</strong>, and hundreds
                  more.
                </p>
              </div>
            </div>

            {/* Right Card */}
            <div className="col-md-3">
              <div
                className="feature-card-alt p-4 h-100"
                data-aos="fade-up"
                data-aos-anchor-placement="center-center"
              >
                <div className="icon-circle mb-3 mx-auto">
                  <i className="bi bi-lightning-charge fs-2"></i>
                </div>
                <h4 className="fw-bold mb-2">Instant Activation</h4>
                <p>
                  Get your domain active immediately with instant DNS setup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domain Transfer Section */}
      <section className="py-5 domain-transfer-section" id="domain-transfer">
        <div className="container">
          <div className="row align-items-center">
            {/* Text Content */}
            <div className="col-lg-6 order-2 order-lg-1">
              <div
                className="content-box p-5 shadow-lg rounded"
                data-aos="flip-right"
              >
                <h2
                  className="fw-bold display-6 mb-3"
                  style={{ color: "orangered" }}
                >
                  Transfer Your Domain
                </h2>
                <p className="fs-5 text-muted mb-4">
                  Already have a domain? Easily transfer it to us and enjoy
                  <strong> better pricing</strong>, world-class{" "}
                  <strong>support</strong>, and powerful{" "}
                  <strong>management tools</strong>.
                </p>
                <button className="btn btn-transfer btn-lg">
                  🚀 Transfer Now
                </button>
              </div>
            </div>

            {/* Image */}
            <div
              className="col-lg-6 text-center order-1 order-lg-2 mb-4 mb-lg-0"
              data-aos="zoom-in"
            >
              <img
                src="https://www.balasai.com/wp-content/uploads/2022/02/domain-banner-img.png"
                alt="Domain Transfer"
                className="img-fluid floating-img"
              />
            </div>
          </div>
        </div>

        {/* Decorative Shapes */}
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </section>

      {/* Domain Privacy Section */}
      <section className="py-5 domain-privacy-unique" id="domain-privacy">
        <div className="overlay">
          <div className="container text-center">
            {/* Floating Illustration */}
            <div className="privacy-img-wrap mx-auto mb-4">
              <img
                src="https://tse1.mm.bing.net/th/id/OIP.yDy4BXPs6MDaKtw0isIWXwHaG8?pid=Api&P=0&h=180"
                alt="Domain Privacy"
                className="img-fluid privacy-img"
              />
            </div>

            {/* Glassmorphism Content */}
            <div className="privacy-content mx-auto p-5" data-aos="zoom-in">
              <h2 className="fw-bold display-5 mb-3 text-white">
                Domain Privacy Protection
              </h2>
              <p className="fs-5 text-light mb-4">
                Safeguard your <strong>personal details</strong> from spammers,
                telemarketers, and hackers. Our privacy protection hides your
                WHOIS data and gives you peace of mind.
              </p>
              <button className="btn btn-light btn-lg shadow-sm">
                🔒 Secure My Domain
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}

      <section className="cta-section py-5 text-center text-white mt-5 mb-4">
        <div className="container" data-aos="zoom-in">
          <h3 className="fw-bold cta-title">Ready to Secure Your Domain?</h3>
          <p className="cta-subtitle mt-3">
            Don’t wait! Register your domain today before someone else takes it.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default DomainRegistration;
