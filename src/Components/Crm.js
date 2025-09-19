import React from "react";
import "../Components/Crm.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function CRM() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <div>
      {/* Header Section */}
      <header className="crm-hero d-flex align-items-center text-center text-white">
        <div className="container">
          <h1 className="crm-title mb-3" data-aos="zoom-in">
            Boost Your Business with CRM
          </h1>
          <p className="crm-subtitle mb-4" data-aos="zoom-in">
            Manage customer relationships efficiently, improve retention, and
            drive sales growth.
          </p>
          <a
            href="#learn-more"
            data-aos="zoom-in"
            className="btn btn-lg btn-primary"
          >
            Learn More
          </a>
        </div>
      </header>

      {/* Intro Content Section */}
      <section className="crm-content py-5" id="learn-more">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="zoom-in">
              <img
                src="https://cdni.iconscout.com/illustration/premium/thumb/optimizing-business-networking-with-crm-systems-illustration-download-in-svg-png-gif-file-formats--system-network-technology-and-pack-illustrations-9830733.png"
                alt="CRM Illustration"
                className="img-fluid rounded shadow-sm"
              />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <h2 className="crm-heading mb-4">
                Customer Relationship Management (CRM)
              </h2>
              <p>
                CRM (Customer Relationship Management) is the combination of
                practices, strategies, and technologies that companies use to
                manage and analyze customer interactions throughout the customer
                lifecycle. The goal is to improve customer service
                relationships, assist with customer retention, and drive sales
                growth.
              </p>
              <p>
                CRM systems compile customer data across different channels and
                points of contact including website, phone, live chat, direct
                mail, marketing materials, and social networks. They also give
                staff detailed information on customers' preferences, history,
                and concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="crm-section py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-6 crm-text">
              <h2 className="crm-title mb-4" data-aos="fade-right">
                Why Choose CRM?
              </h2>
              <p className="crm-para" data-aos="fade-right">
                CRM helps businesses manage and analyze customer interactions
                more effectively. With centralized data, your team can access
                customer history, preferences, and feedback instantly.
              </p>
              <p className="crm-para" data-aos="fade-right">
                It improves customer relationships, ensures better
                communication, and helps in tracking sales opportunities
                seamlessly.
              </p>

              {/* List with Icons */}
              <ul className="crm-list">
                <li data-aos="fade-left">
                  <i className="bi bi-people-fill"></i> Centralized Customer
                  Data
                </li>
                <li data-aos="fade-left">
                  <i className="bi bi-chat-dots-fill"></i> Personalized Service
                </li>
                <li data-aos="fade-left">
                  <i className="bi bi-bar-chart-line-fill"></i> Improved Sales
                  Tracking
                </li>
                <li data-aos="fade-left">
                  <i className="bi bi-heart-fill"></i> Stronger Customer
                  Retention
                </li>
              </ul>
            </div>

            {/* Right Image */}
            <div className="col-lg-6 text-center" data-aos="zoom-in">
              <img
                src="https://static.vecteezy.com/system/resources/previews/004/379/565/non_2x/crm-software-platform-isometric-illustration-client-data-analytics-and-storage-customer-relationship-management-service-3d-concept-business-automation-sales-marketing-statistics-analysts-vector.jpg"
                alt="CRM illustration"
                className="img-fluid crm-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-center text-white mb-4">
        <div className="container" data-aos="zoom-in">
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
