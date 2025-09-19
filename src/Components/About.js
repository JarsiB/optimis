import React, { useEffect } from "react";
import "../App.css";
import AOS from "aos";
import "aos/dist/aos.css";

function About() {
useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });
}, []);

  return (
    <section
      id="about"
      className="py-5"
      style={{ backgroundColor: "#fcfcfcff" }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Left side: Half-circle with content */}
          <div
            className="col-md-6 mb-4 mb-md-0 position-relative"
            data-aos="fade-right"
          >
            <div className="about-half-circle p-5 text-white">
              <h2>ABOUT PAGE</h2>
              <p>
                We are a leading{" "}
                <strong>Website Design & Development Company in Chennai</strong>
                , providing complete solutions including Web Design, Website
                Development, Redesign, Web Hosting, SEO, Online Marketing,
                Content Management, E-Commerce Development, and Mobile Apps. Our
                expertise, strong team, and timely delivery guarantee
                top-quality results.
              </p>
              <div className="mt-4">
                <button className="btn btn-dark me-2">Get Started</button>
              </div>
            </div>
          </div>

          {/* Right side: Image */}
          <div className="col-md-6 text-center" data-aos="fade-left">
            <img
              src="https://wallpapers.com/images/hd/business-team-meeting-discussion-0fko3ka5e278krsw.png"
              alt="Team member"
              className="img-fluid w-100"
              style={{ maxHeight: "600px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
