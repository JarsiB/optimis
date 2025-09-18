import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <footer
      className="text-light position-relative"
      style={{ overflow: "hidden" }}
    >
      {/* Wave Divider */}
      <div
        style={{
          position: "absolute",
          top: "-1px",
          left: 0,
          width: "100%",
          overflow: "hidden",
          lineHeight: 0,
        }}
      >
        <svg
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
          style={{ height: "100px", width: "100%" }}
        >
          <path
            d="M0,0 C300,100 900,0 1200,100 L1200,0 L0,0 Z"
            fill="#1b263b"
          ></path>
        </svg>
      </div>

      {/* Background */}
      <div
        style={{
          background: "linear-gradient(135deg, #0d1b2a, #1b263b, #415a77)",
          paddingTop: "120px",
          paddingBottom: "50px",
        }}
      >
        <div className="container text-center text-md-start">
          <div className="row g-5">
            {/* About */}
            <div className="col-md-3" data-aos="fade-up">
              <a
                className="navbar-brand d-flex flex-column align-items-center"
                href="#home"
                style={{ marginLeft: "20px" }}
              >
                <img
                  src="/OIP.png"
                  alt="Company Logo"
                  style={{ height: "60px" }}
                />

                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#ffffff",
                    marginTop: "6px",
                    textAlign: "center",
                    letterSpacing: "1px",
                  }}
                >
                  OPTIMISTA
                </span>

                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: "500",
                    color: "#ffffff",
                    textAlign: "center",
                  }}
                >
                  Training and Development India Pvt. Ltd.
                </span>
              </a>

              <p
                style={{ fontSize: "16px", lineHeight: "1.8" }}
                className="mt-3"
              >
                Crafting digital solutions with passion and precision. Websites,
                apps & strategies that elevate your brand.
              </p>
            </div>

            {/* Links */}
            <div className="col-md-3" data-aos="fade-up" data-aos-delay="200">
              <h5 className="fw-semibold mb-3" style={{ fontSize: "18px" }}>
                Quick Links
              </h5>
              <ul className="list-unstyled">
                {["Home", "Services", "Portfolio", "Contact"].map((link, i) => (
                  <li key={i} className="mb-3">
                    <a
                      href="#"
                      className="text-light text-decoration-none"
                      style={{ fontSize: "16px" }}
                    >
                      ➝ {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="col-md-3" data-aos="fade-up" data-aos-delay="400">
              <h5 className="fw-semibold mb-3" style={{ fontSize: "18px" }}>
                Get In Touch
              </h5>
              <p style={{ fontSize: "16px" }}>
                <FaMapMarkerAlt className="me-2 text-warning" /> 1/146,
                Poonamallee High Rd, opposite TRISHAN CERAMICS, Adayalampet,
                Vanagaram, Chennai, Tamil Nadu 600095
              </p>
              <p style={{ fontSize: "16px" }}>
                <FaPhoneAlt className="me-2 text-warning" /> +91 82200 52520
              </p>
              <p style={{ fontSize: "16px" }}>
                <FaEnvelope className="me-2 text-warning" /> info@optimista.in
              </p>
            </div>

            {/* Subscribe */}
            <div className="col-md-3" data-aos="fade-up" data-aos-delay="600">
              <h5 className="fw-semibold mb-3" style={{ fontSize: "18px" }}>
                Stay Updated
              </h5>
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "15px",
                  padding: "15px",
                  backdropFilter: "blur(6px)",
                }}
              >
                <input
                  type="email"
                  className="form-control border-0 mb-3"
                  placeholder="Your Email"
                  style={{
                    background: "transparent",
                    color: "#fff",
                    fontSize: "15px",
                  }}
                />
                <button
                  className="btn w-100"
                  style={{
                    background: "orange",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#fff",
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div
            className="d-flex justify-content-center gap-4 mt-5"
            data-aos="zoom-in"
            data-aos-delay="800"
          >
            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map(
              (Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "rgba(255,255,255,0.15)",
                    color: "#fff",
                    fontSize: "22px",
                    transition: "0.4s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "orange";
                    e.currentTarget.style.color = "#fff";
                    e.currentTarget.style.transform = "translateY(-6px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255,255,255,0.15)";
                    e.currentTarget.style.color = "#fff";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Icon />
                </a>
              )
            )}
          </div>

          {/* Bottom */}
          <hr className="border-secondary mt-5" />
          <div className="text-center" style={{ fontSize: "15px" }}>
            © 2024 Optimista. Designed with ❤️ for creativity.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
