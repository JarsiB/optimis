import React, { useEffect } from "react";
import "../Components/IOSApp.css";

import AOS from "aos";
import "aos/dist/aos.css";

export default function IOSApp() {
 useEffect(() => {
     AOS.init({
       duration: 1000, 
       once: true,
     });
   }, []);

  return (
    <div>
      {/* Hero Section with split layout */}
      {/* Hero Section with full background image */}
      <header className="ios-hero-full d-flex align-items-center text-white">
        <div className="container text-center" data-aos="fade-up">
          <h1>
            Build Stunning <span>iOS Apps</span> for Your Business
          </h1>
          <p>
            Reach your audience on iPhone and iPad with beautiful, fast, and
            secure apps. Delight users with intuitive interfaces and smooth
            performance.
          </p>
          <a
            href="#services"
            className="btn btn-outline-light hero-btn mt-3"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            Explore Features
          </a>
        </div>
      </header>
      {/* Section 2: How We Work */}
      <section className="ios-process py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
              <img
                src="https://totechtimes.com/wp-content/uploads/2021/07/ios-app-development-india.png"
                alt="iOS Development Process"
                className="process-img"
              />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <h2>Our Development Process</h2>
              <p>
                We follow a structured approach: ideation, UI/UX design,
                development, testing, and deployment. Each stage ensures your
                app is high-quality, secure, and user-friendly.
              </p>
              <ul>
                <li>Custom Design for Unique Branding</li>
                <li>Agile Development for Faster Delivery</li>
                <li>Continuous Testing & QA</li>
                <li>App Store Submission & Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose iOS */}
      <section className="ios-advantages py-5 bg-light">
        <div className="container text-center">
          <h4 data-aos="fade-up">Why Choose iOS Apps?</h4>
          <div className="row mt-4">
            <div
              className="col-md-4 mb-4"
              data-aos="flip-left"
              data-aos-delay="100"
            >
              <div className="adv-card p-4">
                <h3>High Engagement</h3>
                <p>iOS users show higher retention and engagement rates.</p>
              </div>
            </div>
            <div
              className="col-md-4 mb-4"
              data-aos="flip-left"
              data-aos-delay="200"
            >
              <div className="adv-card p-4">
                <h3>Premium Audience</h3>
                <p>Reach a valuable audience with spending power.</p>
              </div>
            </div>
            <div
              className="col-md-4 mb-4"
              data-aos="flip-left"
              data-aos-delay="300"
            >
              <div className="adv-card p-4">
                <h3>Seamless Ecosystem</h3>
                <p>
                  Integrate with Apple services like iCloud, Siri, and Apple
                  Pay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  */}

      {/* About iOS Apps Section */}
      <section className="ios-about py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side: Content */}
            <div className="col-lg-6" data-aos="fade-right">
              <h2 className="fw-bold mb-3"> iOS Apps</h2>
              <p>
                iOS apps provide high performance, smooth user experiences, and
                strong security. They offer intuitive interfaces, fast
                performance, and integration with Apple services. Building an
                iOS app helps your business reach a premium audience while
                maintaining a reliable and professional experience.
              </p>
              <ul className="list-unstyled mt-3">
                <li>✔ Optimized for iPhone & iPad</li>
                <li>✔ Secure and stable architecture</li>
                <li>✔ Sleek and intuitive UI/UX design</li>
                <li>✔ Integration with Apple ecosystem services</li>
              </ul>
            </div>

            {/* Right Side: Image */}
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <img
                src="https://plus.unsplash.com/premium_photo-1683262038148-2ac280407276?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW9zJTIwYXBwfGVufDB8fDB8fHww"
                alt="iOS App Illustration"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-center text-white mb-4">
        <div className="container">
          <h3 className="fw-bold cta-title">Launch Your iOS App Today</h3>
          <p className="cta-subtitle mt-3">
            Reach millions of iPhone and iPad users with a high-performance,
            secure, and beautifully designed iOS application tailored to your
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
