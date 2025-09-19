import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from "aos";
import "aos/dist/aos.css";

const workingSteps = [
  {
    title: "Planning",
    description: "We carefully plan every step to ensure success.",
    icon: "https://img.icons8.com/ios-filled/50/ffffff/settings.png",
  },
  {
    title: "Idea",
    description: "We brainstorm innovative ideas to solve problems.",
    icon: "https://img.icons8.com/ios-filled/50/ffffff/idea.png",
  },
  {
    title: "Execution",
    description: "We turn ideas into actionable tasks.",
    icon: "https://img.icons8.com/ios-filled/50/ffffff/approval.png",
  },
  {
    title: "Development",
    description: "We build products with precision and care.",
    icon: "https://img.icons8.com/ios-filled/50/ffffff/process.png",
  },
  {
    title: "Review",
    description: "We analyze the results and refine our approach.",
    icon: "https://img.icons8.com/ios-filled/50/ffffff/checked-checkbox.png",
  },
];

const OurWork = () => {
 useEffect(() => {
   AOS.init({
     duration: 1000,
     once: true,
   });
 }, []);

  return (
    <section className="py-5" style={{ backgroundColor: "#faf9f8ff" }}>
      <div className="container">
        <h2
          className="text-center fw-bold mb-5"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          <span style={{color:"orange"}}>Our</span>{" "}
          <span style={{ color: "lightblue" }}>Working Process</span>
        </h2>

        <div className="row g-4">
          {workingSteps.map((step, index) => (
            <div
              key={index}
              className="col-md-6 col-lg-4"
              data-aos="zoom-in"
              data-aos-delay={index * 200}
            >
              <div
                className="card text-center border-0 shadow-sm h-100 step-card"
                style={{
                  borderRadius: "15px",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  background:
                    "linear-gradient(135deg, #0d6efd 0%, #00bcd4 100%)",
                  color: "white",
                }}
              >
                <div className="card-body p-4">
                  {/* Step Icon */}
                  <div
                    className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center step-icon"
                    style={{
                      width: "80px",
                      height: "80px",
                      background: "rgba(255,255,255,0.2)",
                    }}
                  >
                    <img src={step.icon} alt={step.title} width="40" />
                  </div>
                  <h5 className="fw-bold">{step.title}</h5>
                  <p className="small">{step.description}</p>
                  <span
                    className="badge bg-light text-dark mt-2"
                    style={{ fontSize: "0.85rem" }}
                  >
                    Step {index + 1}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWork;
