// import React from "react";
// import Navbar from "./Components/Navbar";
// import Hero from "./Components/Hero";
// import About from "./Components/About";
// import Services from "./Components/Services";
// import Contact from "./Components/Contact";
// import OurWork from "./Components/OurWork";
// import Testimonial from "./Components/Testimonials ";
// import Footer from "./Components/Footer";

// function App() {
//   return (
//     <div>
//       <Navbar />
//       <Hero />
//       <About />
//       <Services />
//       <OurWork />
//       <Testimonial/>
//       {/* <Contact /> */}
//   <Footer/>
//     </div>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Services from "./Components/Services";
import Contact from "./Components/Contact";
import OurWork from "./Components/OurWork";
import Footer from "./Components/Footer";

// Separate pages
import StaticWebsite from "./Components/StaticWebsite";
import Testimonial from "./Components/Testimonials ";
import DynamicWebsite from "./Components/DynamicWebsite";
import EcommercePage from "./Components/EcommercePage";
import AndroidApp from "./Components/AndroidApp";
import IOSApp from "./Components/IOSApp";
import SEOPage from "./Components/SEOPage";
import SocialMediaPage from "./Components/SocialMediaPage";
import LogoCreation from "./Components/LogoCreation";
import Brochure from "./Components/Brochure";
import CRM from "./Components/Crm";
import Chatbot from "./Components/Chatbot";
import DomainRegistration from "./Components/DomainRegistration";
import DomainTransfer from "./Components/DomainTransfer ";
import HostingPage from "./Components/HostingPage";
import ScrollToTop from "./ScrollToTop";
import TrademarkPage from "./Components/TrademarkPage ";
import CopyrightPage from "./Components/CopyrightPage ";
// import DynamicWebsite from "./Pages/DynamicWebsite";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Services />
                <OurWork />
                <Testimonial />
                <Contact />
              </>
            }
          />

          <Route path="/static" element={<StaticWebsite />} />
          <Route path="/dynamic" element={<DynamicWebsite />} />
          <Route path="/e-commerce" element={<EcommercePage />} />
          <Route path="/android" element={<AndroidApp />} />
          <Route path="/ios" element={<IOSApp />} />
          <Route path="/seo" element={<SEOPage />} />
          <Route path="/media" element={<SocialMediaPage />} />
          <Route path="/logo" element={<LogoCreation />} />
          <Route path="/brochure" element={<Brochure />} />
          <Route path="/crm" element={<CRM />} />
          <Route path="/chat" element={<Chatbot />} />
          <Route path="/dregist" element={<DomainRegistration />} />
          <Route path="/dtransfer" element={<DomainTransfer />} />
          <Route path="/host" element={<HostingPage />} />
          <Route path="/trade" element={<TrademarkPage />} />
          <Route path="/copy" element={<CopyrightPage />} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
