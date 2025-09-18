import React from "react";
import "../App.css"; // import custom css for background

function Hero() {
  return (
    <header className=" hero-section2 text-center py-5 fade-in ">
      {/* <br/><br/> */}
      <div className="container mt-5">
        <h1
          className="display-5 fw-bold slide-down float-text"
          style={{ color: "#08fefaff" }}
        >
          Optimista
        </h1>

        <p
          className="lead mb-3 slide-up delay-1"
          style={{ color: "#08fefaff" }}
        >
          Empowering Businesses with Digital Innovation
        </p>
        <p className="fade-up delay-2">
          With 27+ years of expertise, we specialize in Web Development, Mobile
          Applications, Branding, and Digital Marketing — delivering impactful
          solutions that drive growth and success.
        </p>
      </div>
    </header>
  );
}

export default Hero;
