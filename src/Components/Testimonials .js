import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from "aos";
import "aos/dist/aos.css";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO, TechCorp",
    feedback:
      "Optimista transformed our online presence. Their design and development skills are top-notch!",
    img: "https://tse1.mm.bing.net/th/id/OIP.ZGCy-6F4IjzcfqtkHnI82QHaHa?pid=Api&P=0&h=180",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Marketing Head, BrightMedia",
    feedback:
      "The team delivered exactly what we needed. Our sales and customer engagement have increased massively.",
    img: "https://tse1.mm.bing.net/th/id/OIP.ZGCy-6F4IjzcfqtkHnI82QHaHa?pid=Api&P=0&h=180",
    rating: 4,
  },
  {
    name: "Michael Smith",
    role: "Founder, StartX",
    feedback:
      "Their innovative solutions helped us scale faster. Highly recommend their services!",
    img: "https://tse1.mm.bing.net/th/id/OIP.ZGCy-6F4IjzcfqtkHnI82QHaHa?pid=Api&P=0&h=180",
    rating: 5,
  },
];

const Testimonial = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out",  });
  }, []);

  return (
    <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container">
        <h2
          className="text-center mb-4 fw-bold"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <span style={{ color: "orange" }}>What Our </span>
          <span style={{ color: "lightblue" }}>Clients Say</span>
        </h2>

        <div className="row g-4">
          {testimonials.map((testi, index) => (
            <div
              key={index}
              className="col-md-4"
              data-aos="zoom-in"
              data-aos-delay={index * 200} // stagger effect
            >
              <div
                className="card h-100 shadow-lg border-0"
                style={{ borderRadius: "15px" }}
              >
                <div className="card-body text-center p-4">
                  <img
                    src={testi.img}
                    alt={testi.name}
                    className="rounded-circle mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                    }}
                  />
                  <h5 className="fw-bold">{testi.name}</h5>

                  {/* Star Rating */}
                  <div className="mb-3">
                    {[...Array(testi.rating)].map((_, i) => (
                      <span
                        key={i}
                        style={{ color: "#f4c150", fontSize: "18px" }}
                      >
                        ★
                      </span>
                    ))}
                    {[...Array(5 - testi.rating)].map((_, i) => (
                      <span key={i} style={{ color: "#ccc", fontSize: "18px" }}>
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-muted" style={{ fontStyle: "italic" }}>
                    "{testi.feedback}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
