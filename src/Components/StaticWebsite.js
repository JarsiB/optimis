import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaPaintBrush,
  FaSearch,
} from "react-icons/fa";
// import "../App.css";
import "../Components/Static.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function StaticWebsite() {
   useEffect(() => {
     AOS.init({
       duration: 1000, // animation speed
       once: true, // animation once dhan nadakum
     });
   }, []);
  return (
    <div>
      {/* Hero Section */}
      <section
        className="text-white text-center d-flex align-items-center"
        style={{
          background:
            "url('https://png.pngtree.com/thumb_back/fw800/background/20250907/pngtree-smart-bi-and-business-analysis-ba-with-kpi-dashboard-concept-website-image_19013831.webp') center/cover no-repeat",
          height: "90vh",
        }}
      >
        <div className="container">
          <h1
            className="display-4 fw-bold"
            data-aos="zoom-in"
            style={{ color: "#fcd34d" }}
          >
            Static Website Development
          </h1>
          <p className="lead mt-3" data-aos="zoom-in">
            Fast, secure, and visually stunning static websites tailored for
            your business.
          </p>
          <a
            href="#services"
            className="btn btn-warning btn-lg mt-3"
            data-aos="zoom-in"
          >
            Explore Services
          </a>
        </div>
      </section>

      {/* About / Why Choose Us Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0" data-aos="zoom-in">
              <img
                src="https://images.unsplash.com/photo-1678380734595-572697e1a2b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA5fHx3ZWJzaXRlJTIwZGVzaWdufGVufDB8fDB8fHww"
                alt="Static Website"
                className="img-fluid"
                style={{
                  maxHeight: "500px",
                  objectFit: "cover",
                  width: "800px",
                }} // 👈 adjust height here
              />
            </div>
            <div className="col-md-6">
              <h2 className="fw-bold" data-aos="fade-left">
                Why Static Websites?
              </h2>
              <p className="mt-3" data-aos="fade-left">
                Static websites are ideal for businesses looking for high-speed,
                secure, and SEO-friendly web presence. They are cost-effective,
                easy to maintain, and ensure your brand’s online image looks
                professional.
              </p>
              <ul
                className="list-group list-group-flush mt-3"
                data-aos="fade-left"
              >
                <li className="list-group-item">Lightning-fast performance</li>
                <li className="list-group-item">Highly secure & reliable</li>
                <li className="list-group-item">
                  Optimized for search engines
                </li>
                <li className="list-group-item">Low maintenance costs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-light py-5" id="services">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            Our Static Website Services
          </h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="shadow-card h-100" data-aos="zoom-in">
                <FaLaptopCode size={50} className="text-warning mb-3" />
                <h5 className="fw-bold">Custom Development</h5>
                <p>
                  We build tailored static websites that perfectly match your
                  business requirements.
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div
                className="p-4 shadow-card rounded bg-white h-100"
                data-aos="zoom-in"
              >
                <FaMobileAlt size={50} className="text-warning mb-3" />
                <h5 className="fw-bold">Responsive Design</h5>
                <p>
                  Websites that look stunning and function seamlessly on any
                  device or screen size.
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div
                className="p-4 shadow-card rounded bg-white h-100"
                data-aos="zoom-in"
              >
                <FaPaintBrush size={50} className="text-warning mb-3" />
                <h5 className="fw-bold">Modern UI/UX</h5>
                <p>
                  Beautiful and user-friendly interfaces that enhance user
                  engagement and retention.
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div
                className="p-4 shadow-card rounded bg-white h-100 mt-4 mt-md-0"
                data-aos="zoom-in"
              >
                <FaSearch size={50} className="text-warning mb-3" />
                <h5 className="fw-bold">SEO Optimization</h5>
                <p>
                  Optimized structure and content to rank higher on Google and
                  drive traffic to your business.
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div
                className="p-4 shadow-card rounded bg-white h-100 mt-4 mt-md-0"
                data-aos="zoom-in"
              >
                <FaLaptopCode size={50} className="text-warning mb-3" />
                <h5 className="fw-bold">Maintenance & Support</h5>
                <p>
                  Reliable support to keep your website updated, secure, and
                  performing at its best.
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div
                className="p-4 shadow-card rounded bg-white h-100 mt-4 mt-md-0"
                data-aos="zoom-in"
              >
                <FaPaintBrush size={50} className="text-warning mb-3" />
                <h5 className="fw-bold">Brand-Oriented Design</h5>
                <p>
                  Designs that reflect your brand’s identity and help create a
                  strong online presence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Process Section */}
      <section className="py-5" id="development-process">
        <div className="container">
          <h2 className="text-center fw-bold mb-5" data-aos="zoom-in">
            Our Development Process
          </h2>
          <div className="row text-center">
            <div className="col-md-3 mb-4" data-aos="zoom-in">
              <div className="step-card" data-step="1">
                <h5 className="fw-bold">Consultation</h5>
                <p>Understanding your requirements and goals.</p>
              </div>
            </div>
            <div className="col-md-3 mb-4" data-aos="zoom-in">
              <div className="step-card" data-step="2">
                <h5 className="fw-bold">Design</h5>
                <p>Crafting a modern, user-friendly design.</p>
              </div>
            </div>
            <div className="col-md-3 mb-4" data-aos="zoom-in">
              <div className="step-card" data-step="3">
                <h5 className="fw-bold">Development</h5>
                <p>Building a responsive, secure, and fast website.</p>
              </div>
            </div>
            <div className="col-md-3 mb-4" data-aos="zoom-in">
              <div className="step-card" data-step="4">
                <h5 className="fw-bold">Launch & Support</h5>
                <p>Deploying your website and providing ongoing support.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="cta-section py-5 text-center text-white mb-4"
        data-aos="zoom-in"
      >
        <div className="container">
          <h3 className="fw-bold cta-title">Start Your Static Website Today</h3>
          <p className="cta-subtitle mt-3">
            Contact us to create a professional website that boosts your brand
            and conversions.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}

export default StaticWebsite;
