// src/Components/Chatbot.js
import React from "react";
import "../Components/Chatbot.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Chatbot() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <div>
      {/* Hero Section */}
      <header className="chatbot-hero d-flex align-items-center text-center text-white mt-5 p-2">
        <div className="container ">
          <h1
            className="chatbot-title mb-3"
            data-aos="zoom-in"
            style={{ color: "#fcd34d" }}
          >
            Engage Smarter with Our Chatbot
          </h1>
          <p className="chatbot-subtitle mb-4" data-aos="zoom-in">
            Automate customer conversations, provide instant support, and
            improve user experience with AI-powered chatbots.
          </p>
          <a
            href="#learn-more"
            className="btn btn-lg btn-primary"
            data-aos="zoom-in"
          >
            Learn More
          </a>
        </div>
      </header>

      {/* Intro Section */}
      <section className="chatbot-content py-5" id="learn-more">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="zoom-in">
              <img
                src="https://siamcomputing.com/wp-content/uploads/2022/05/Chatbot.png"
                alt="Chatbot Illustration"
                className="img-fluid h-100 w-100"
              />
            </div>
            <div className="col-lg-6">
              <h4
                className="chatbot-heading mb-4 display-4 fw-bold"
                data-aos="fade-left"
              >
                AI-Powered Chatbot
              </h4>
              <p className="fs- mb-3" data-aos="fade-left">
                Our AI-powered chatbot helps businesses handle customer queries
                in real-time, drastically reducing response times and ensuring
                that your customers always get timely support—even outside of
                working hours. By automating repetitive questions and providing
                instant answers, your team can focus on more complex tasks,
                increasing overall efficiency and customer satisfaction.
              </p>
              <p className=" mb-3" data-aos="fade-left">
                The chatbot can answer FAQs, book appointments, track orders,
                and even assist with product recommendations. It integrates
                seamlessly with popular CRM and customer support tools, ensuring
                all interactions are logged and actionable insights are
                captured. With advanced natural language processing, the chatbot
                understands user intent, handles multi-step conversations, and
                provides personalized responses, creating a smooth, human-like
                interaction experience.
              </p>
              <p className="mb-3" data-aos="fade-left">
                Additionally, it supports multiple languages, adapts to your
                brand’s tone, and can scale effortlessly as your business grows.
                Implementing this AI chatbot not only enhances customer
                engagement but also reduces operational costs, providing a
                smart, 24/7 solution for modern businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="chatbot-features py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center mb-5" data-aos="zoom-in">
            Why Choose Our Chatbot?
          </h2>
          <div className="row g-4">
            {[
              {
                icon: "bi bi-lightning-charge-fill",
                title: "Instant Replies",
                text: "Provide answers in seconds, reducing waiting time.",
              },
              {
                icon: "bi bi-robot",
                title: "24/7 Availability",
                text: "Your business is always active, day and night.",
              },
              {
                icon: "bi bi-gear-fill",
                title: "Easy Integration",
                text: "Works with CRM, websites, and apps seamlessly.",
              },
              {
                icon: "bi bi-emoji-smile-fill",
                title: "Better Engagement",
                text: "Delight customers with smooth, natural conversations.",
              },
            ].map((item, idx) => (
              <div key={idx} className="col-md-6 col-lg-3" data-aos="fade-down">
                <div className="card h-100 text-center shadow border-0 p-3">
                  <div className="icon-circle ">
                    <i className={item.icon}></i>
                  </div>
                  <h5 className="card-title mt-3">{item.title}</h5>
                  <p className="card-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="cta-section py-5 text-center text-white mb-5"
        data-aos="zoom-in"
      >
        <div className="container">
          <h3 className="fw-bold cta-title">
            Boost Your Customer Support Today
          </h3>
          <p className="cta-subtitle mt-3">
            Deploy our chatbot and experience effortless customer interaction.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
