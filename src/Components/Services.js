import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  {
    title: "Custom Website Solutions",
    description:
      "We build modern, responsive websites tailored to showcase your brand and attract customers effectively.",
    img: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg",
  },
  {
    title: "Mobile App Development",
    description:
      "Our team creates mobile applications that enhance user experience and strengthen customer engagement.",
    img: "https://images.pexels.com/photos/248528/pexels-photo-248528.jpeg",
  },
  {
    title: "Brand Strategy & Identity",
    description:
      "We craft strong brand identities that resonate with your audience and create lasting impressions.",
    img: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg",
  },
  {
    title: "SEO & Digital Marketing",
    description:
      "We optimize your online presence to drive traffic, generate leads, and increase conversions.",
    img: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg",
  },
  {
    title: "E-Commerce Solutions",
    description:
      "We develop secure and scalable e-commerce platforms to grow your online business seamlessly.",
    img: "https://media.gettyimages.com/id/1467976868/photo/the-convenience-of-shopping-online.jpg?s=612x612&w=0&k=20&c=klHJItA8JiXgaA6X2iMQ0yLQdg0q6EUE6-Keb-oOzzc=",
  },
  {
    title: "Social Media Campaigns",
    description:
      "We design social media strategies to boost your brand visibility and engage with your audience effectively.",
    img: "https://media.gettyimages.com/id/1495076182/photo/close-up-of-young-woman-using-smartphone-on-social-media-network-application-viewing-posts.jpg?s=612x612&w=0&k=20&c=P4IrTU9PcvbyReCt7mgQRp4SZju6WnsbfS-TpPdrBXM=",
  },
];

function Services() {
  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out" });
  }, []);

  return (
    <section id="services" className="py-5" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <h2 className="text-center mb-4" data-aos="fade-down">
          <span style={{ color: "orange" }}>Our </span>
          <span style={{ color: "lightblue" }}>Services</span>
        </h2>
        <p className="text-center mb-5" data-aos="fade-up">
          Explore the range of services we offer to boost your business and
          presence
        </p>

        <div className="row g-4 ">
          {services.map((service, index) => (
            <div
              key={index}
              className="col-md-4 col-sm-12"
              // data-aos="zoom-in"data-aos="fade-up"
              data-aos-duration="3000"
              data-aos-delay={index * 150} // staggered animation
            >
              <div
                className="card h-100 shadow-sm text-white text=start service-card-inner "
                style={{
                  borderRadius: "10px",
                  overflow: "hidden",
                  position: "relative",
                  height: "350px",
                }}
              >
                {/* Full image */}
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-100 service-img"
                  style={{
                    objectFit: "cover",
                    height: "450px",
                    transition: "transform 0.5s ease",
                  }}
                />

                {/* Overlay */}
                <div
                  className="overlay"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0,0,0,0.4)",
                    zIndex: 1,
                    transition: "background-color 0.5s ease",
                  }}
                ></div>

                {/* Title */}
                <div
                  style={{
                    position: "absolute",
                    top: "80%",
                    left: "40%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 2,
                    padding: "0 1rem",
                  }}
                >
                  <h5
                    style={{
                      borderTop: "3px solid orange",
                      display: "inline-block",
                      paddingBottom: "4px",
                      marginBottom: "10px",
                    }}
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                  >
                    {service.title}
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
