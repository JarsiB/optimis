import React, { useEffect } from "react";
import AOS from "aos";
import {
  FaPalette,
  FaVectorSquare,
  FaLightbulb,
  FaRegSmile,
} from "react-icons/fa";
import {
  FaRocket,
  FaBullseye,
  FaBookOpen,
  FaPaintBrush,
  FaStar,
} from "react-icons/fa";

import "../Components/logo.css";
export default function LogoCreation() {
  useEffect(() => {
      AOS.init({
        duration: 1000, 
        once: true,
      });
    }, []);
  return (
    <div className="logo-page">
      {/* Hero Section */}
      {/* Hero Section */}
      <header className="hero-section1 d-flex align-items-center justify-content-center text-center mt-5">
        <div className="hero-overlay"></div> {/* Overlay behind content */}
        <div className="hero-content">
          <h1 className="hero-title">Custom Logo Design</h1>
          <p className="hero-subtitle">
            Build your identity with a professional and unique logo
          </p>
          <a href="#contact" className="btn btn-hero">
            Get Started
          </a>
        </div>
      </header>

      <section className="logo-info-section py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Image */}
            <div className="col-md-6 mb-4 mb-md-0" data-aos="zoom-in">
              <img
                src="https://cdn.pixabay.com/photo/2023/04/13/21/42/circles-7923504_1280.png"
                alt="Logo Design"
                className="img-fluid w-100 h-100"
              />
            </div>

            {/* Right Side Content */}
            <div className="col-md-6" data-aos="fade-left">
              <h2 className="logo-info-title">
                Why do you need a custom company logo?
              </h2>
              <p className="logo-info-text">
                The success of your brand image hinges on your business logo.
                People possess a natural talent for recognizing visual symbols.
                With a recognizable and skillfully designed logo, you can leave
                a long-lasting imprint on your potential customers or clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-reasons-section py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Content */}
            <div className="col-md-6 mb-4 mb-md-0" data-aos="fade-right">
              <h2 className="reasons-title">
                Why should you choose a professional logo for your business?
              </h2>
              <ul className="reasons-list mt-3">
                <li>
                  <FaRocket className="reason-icon" /> Elevates brand
                  recognition
                </li>
                <li>
                  <FaBullseye className="reason-icon" /> Differentiates you from
                  competitors
                </li>
                <li>
                  <FaBookOpen className="reason-icon" /> Weaves a captivating
                  brand narrative
                </li>
                <li>
                  <FaPaintBrush className="reason-icon" /> Gives you control
                  over your visual identity
                </li>
                <li>
                  <FaStar className="reason-icon" /> Leaves a lasting impression
                </li>
              </ul>
            </div>

            {/* Right Side Image */}
            <div className="col-md-6 text-center" data-aos="zoom-in">
              <img
                src="https://www.happycoders.in/wp-content/uploads/2020/09/logo.png"
                alt="Professional Logo"
                className="img-fluid w-100 h-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 col-sm-6 mb-4">
              <div
                className="feature-card"
                data-aos="fade-up"
                data-aos-duration="3000"
              >
                <FaPalette className="feature-icon" />
                <h5>Creative Designs</h5>
                <p>Unique, modern, and eye-catching logos.</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 mb-4">
              <div
                className="feature-card"
                data-aos="fade-up"
                data-aos-duration="3000"
              >
                <FaVectorSquare className="feature-icon" />
                <h5>Scalable</h5>
                <p>Looks perfect on websites, prints, and billboards.</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 mb-4">
              <div
                className="feature-card"
                data-aos="fade-up"
                data-aos-duration="3000"
              >
                <FaLightbulb className="feature-icon" />
                <h5>Brand Identity</h5>
                <p>Reflects your vision & strengthens your brand.</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 mb-4">
              <div
                className="feature-card"
                data-aos="fade-up"
                data-aos-duration="3000"
              >
                <FaRegSmile className="feature-icon" />
                <h5>Memorable</h5>
                <p>Leaves a lasting impression on customers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="cta-section text-center text-white py-5 mb-5"
        data-aos="zoom-in"
      >
        <div className="container">
          <h3 className="fw-bold">Start Your Logo Journey Today</h3>
          <p className="mt-3">
            Contact us to design a professional logo that makes your brand stand
            out.
          </p>
          <a href="#contact" className="btn btn-cta mt-3">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
