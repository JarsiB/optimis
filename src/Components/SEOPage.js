import React, { useEffect } from "react";
import AOS from "aos";
import "./SEOPage.css";

export default function SEOPage() {
 useEffect(() => {
     AOS.init({
       duration: 1000, 
       once: true,
     });
   }, []);
  return (
    <div>
      {/* Hero Section */}
      <header className="seo-hero d-flex align-items-center text-center text-white">
        <div className="container">
          <h1 className="seo-title" data-aos="zoom-in">
            Boost Your Business with <span>SEO Excellence</span>
          </h1>
          <p className="seo-subtitle" data-aos="zoom-in">
            Drive traffic, increase conversions, and dominate search engines.
          </p>
          <a
            href="#contact"
            className="btn btn-warning btn-lg mt-3"
            data-aos="zoom-in"
          >
            Explore{" "}
          </a>
        </div>
      </header>

      <section className="seo-intro py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side - Image */}
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="zoom-in">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=80"
                alt="SEO Illustration"
                className="img-fluid rounded shadow"
              />
            </div>

            {/* Right Side - Content */}
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4" data-aos="fade-left">
                What is SEO?
              </h2>
              <p data-aos="fade-left">
                SEO (Search Engine Optimization) is the process of making your
                website more visible in search engines like Google — without
                paid ads. A higher rank means more visitors and potential
                customers.
              </p>
              <p data-aos="fade-left">
                SEO covers areas like text, images, local search, and even
                videos. With the right strategy, your website can reach the
                right audience at the right time.
              </p>
              <p data-aos="fade-left">
                It works through two main methods: <b>On-page SEO</b> (content,
                keywords, site structure) and <b>Off-page SEO</b> (backlinks and
                credibility). Together, they build trust and improve rankings.
              </p>
              <p data-aos="fade-left">
                Search engines act like robots — scanning and ranking sites. By
                following proven SEO practices, you ensure your business appears
                when customers search for your products or services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About SEO Section */}
      <section className="seo-about py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div
              className="col-lg-6 order-lg-1 order-2"
              data-aos="fade-right"
              data-aos-offset="300"
              data-aos-easing="ease-in-sine"
            >
              <h2 className="fw-bold mb-3">How SEO Helps Your Business</h2>
              <p>
                SEO is more than ranking—it’s about connecting your brand with
                the right audience at the right time. A well-optimized site
                ensures that people searching for your products or services can
                find you easily.
              </p>
              <p>
                From local searches to industry-specific queries, SEO makes your
                business visible across multiple channels. This improves
                credibility, builds trust, and brings long-term growth.
              </p>
              <h4 className="mt-4 fw-bold">Our Focus Areas</h4>
              <ul>
                <li>Creating high-quality, search-friendly content</li>
                <li>Improving site speed and mobile responsiveness</li>
                <li>Building authority with ethical backlinks</li>
                <li>Tracking performance with data-driven insights</li>
              </ul>
            </div>

            {/* Right Image */}
            <div
              className="col-lg-6 order-lg-2 order-1 mb-4 mb-lg-0"
              data-aos="zoom-in"
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80"
                alt="Search Engine Optimization"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="seo-services py-5" style={{ background: "#" }}>
        <h2
          className="text-center fw-bold mb-5"
          style={{ fontSize: "2.5rem", color: "#0d47a1" }}
        >
          Our SEO Services
        </h2>
        <div className="container" style={{ marginLeft: "20px" }}>
          <div
            className="service-step d-flex align-items-start mb-5 "
            data-aos="fade-left"
          >
            <div className="icon-circle me-4">
              <img
                src="https://img.icons8.com/color/64/000000/seo.png"
                alt="Keyword Research"
              />
            </div>
            <div>
              <h4 className="fw-bold" style={{ color: "#0d47a1" }}>
                Keyword Research
              </h4>
              <p style={{ color: "#333" }}>
                Identify the most profitable search terms that drive quality
                traffic and improve your ranking potential.
              </p>
            </div>
          </div>

          <div
            className="service-step d-flex align-items-start mb-5"
            data-aos="fade-left"
          >
            <div className="icon-circle me-4">
              <img
                src="https://img.icons8.com/color/64/000000/combo-chart.png"
                alt="Reporting & Analysis"
              />
            </div>
            <div>
              <h4 className="fw-bold" style={{ color: "#0d47a1" }}>
                Reporting & Analysis
              </h4>
              <p style={{ color: "#333" }}>
                Stay updated with transparent reports and in-depth analysis that
                reveal your SEO performance.
              </p>
            </div>
          </div>

          <div
            className="service-step d-flex align-items-start"
            data-aos="fade-left"
          >
            <div className="icon-circle me-4">
              <img
                src="https://img.icons8.com/color/64/000000/link.png"
                alt="Link Building"
              />
            </div>
            <div>
              <h4 className="fw-bold" style={{ color: "#0d47a1" }}>
                Link Building
              </h4>
              <p style={{ color: "#333" }}>
                Enhance your domain authority by building high-quality backlinks
                from trusted and relevant websites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="seo-process py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="zoom-in">
              <img
                src="https://media.istockphoto.com/id/2206669299/photo/digital-marketing-expert-analyzing-seo-strategies-on-laptop-with-futuristic-virtual-interface.webp?a=1&b=1&s=612x612&w=0&k=20&c=Cuwt5lXcTE0eXJljOxrXw_LY2ox7yij3pY6rCntT4Cc="
                alt="SEO Process"
                className="process-img"
              />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <h2>Our SEO Process</h2>
              <p>
                We follow a proven SEO strategy to bring sustainable results for
                your business.
              </p>
              <ul>
                <li>Website Audit & Research</li>
                <li>Technical & On-Page Optimization</li>
                <li>Content Marketing</li>
                <li>Backlink Building</li>
                <li>Performance Tracking & Reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-center text-white mb-4">
        <div className="container" data-aos="zoom-in">
          <h3 className="fw-bold cta-title">
            Boost Your Online Visibility Today
          </h3>
          <p className="cta-subtitle mt-3">
            Partner with us for expert SEO strategies that drive traffic,
            increase leads, and grow your business.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
