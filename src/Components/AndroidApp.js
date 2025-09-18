import React, { useEffect } from "react";
import "../Components/AndroidApp.css";

import AOS from "aos";
import "aos/dist/aos.css";
export default function AndroidApp() {
  useEffect(() => {
    AOS.init({ duration: 1000 }); // animations last 1000ms and play once
  }, []);
  return (
    <div>
      {/* Hero Section */}
      <header className="android-hero d-flex align-items-center justify-content-center text-center text-white">
        <div className="hero-content">
          <h1 className="hero-title">
            Transform Your Business with <span>Android Apps</span>
          </h1>
          <p className="hero-subtitle">
            Innovative, scalable, and feature-rich Android applications tailored
            to your business.
          </p>
          <a href="#details" className="btn btn-warning hero-btn">
            Explore Details
          </a>
        </div>
      </header>

      {/* Section 1: About Android Apps */}
      <section className="android-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6" data-aos="fade-up">
              <h2>About Our Android Apps</h2>
              <p>
                Android applications are one of the best ways to connect with
                your audience. They allow businesses to offer personalized
                experiences, drive engagement, and provide services directly at
                the fingertips of users.
              </p>
              <p>
                Our apps are designed to be responsive, secure, and highly
                intuitive, ensuring users can navigate effortlessly and
                businesses can achieve their objectives.
              </p>
            </div>
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <img
                src="https://images.unsplash.com/photo-1587573578335-9672da4d0292?w=1200&auto=format&fit=crop&q=80"
                alt="Android App Illustration"
                className="details-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Benefits */}
      <section className="android-section py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div
              className="col-lg-6 text-center mb-4 mb-lg-0"
              data-aos="fade-right"
            >
              <img
                src="https://images.unsplash.com/photo-1685062428479-e310b7851de5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YW5kcm9pZGFwcCUyMHBuZ3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Business Growth"
                className="details-img"
              />
            </div>
            <div className="col-lg-6" data-aos="fade-up">
              <h2>Business Benefits</h2>
              <p>
                Mobile apps increase brand visibility and allow customers to
                interact with your business seamlessly. Notifications, loyalty
                features, and integrated social media connectivity enhance
                engagement.
              </p>
              <p>
                With a dedicated Android app, your business can provide 24/7
                access to services, creating convenience for users and driving
                repeat interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Approach */}
      <section className="android-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6" data-aos="fade-up">
              <h2>Our Approach to Android Development</h2>
              <p>
                We analyze business goals and create tailored Android
                applications that solve real-world challenges. Each app is
                crafted to offer high performance, intuitive design, and
                seamless user experience.
              </p>
              <p>
                Our process ensures security, scalability, and easy maintenance,
                keeping your app future-ready and compatible with the latest
                Android versions.
              </p>
            </div>
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <img
                src="https://plus.unsplash.com/premium_photo-1683262038148-2ac280407276?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFuZHJvaWQlMjBhcHB8ZW58MHx8MHx8fDA%3D"
                alt="Development Process"
                className="details-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Us */}
      <section className="android-section py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div
              className="col-lg-6 text-center mb-4 mb-lg-0"
              data-aos="fade-right"
            >
              <img
                src="https://media.istockphoto.com/id/1093986142/photo/social-media-icon-computer-network-connection-community-people-mobile-phone-app.webp?a=1&b=1&s=612x612&w=0&k=20&c=vLFf8hTiL-Wl0cISQ_UnY8Qh7lkhQ-_Lyna8APtgtr4="
                alt="Choose Us"
                className="details-img"
              />
            </div>
            <div className="col-lg-6" data-aos="fade-up">
              <h2>Why Choose Us</h2>
              <p>
                We are committed to delivering apps that meet your business
                requirements. With a strong focus on user experience and
                performance, we ensure your Android app stands out in a crowded
                market.
              </p>
              <p>
                Our team provides full support, from initial consultation to
                deployment and post-launch maintenance, ensuring long-term
                success for your mobile app project.
              </p>
              <a href="#contact" className="btn btn-primary mt-3">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-center text-white mb-4">
        <div className="container" data-aos="zoom-in">
          <h3 className="fw-bold cta-title">Launch Your Android App Today</h3>
          <p className="cta-subtitle mt-3">
            Connect with your customers, boost engagement, and grow your
            business with a custom Android application tailored to your needs.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
