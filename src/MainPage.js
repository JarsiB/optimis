import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
import OurWork from "./Components/OurWork";
import Testimonial from "./Components/Testimonials ";
import Footer from "./Components/Footer";

function MainPage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <OurWork />
      <Testimonial />
      {/* <Contact /> */}
      <Footer />
    </div>
  );
}

export default MainPage;
