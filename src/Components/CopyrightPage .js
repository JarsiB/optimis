import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Components/CopyrightPage .css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const CopyrightPage = () => {
   useEffect(() => {
     AOS.init({
       duration: 1000,
       once: true,
     });
   }, []);
  return (
    <div className="copyright-page">
      {/* Hero Section */}
      <section
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          backgroundImage: `url('https://st3.depositphotos.com/1071909/14471/i/450/depositphotos_144710201-stock-photo-copyright-and-intellectual-property.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "90vh",
        }}
      >
        <div className="container">
          <h1
            className="display-4 fw-bold"
            style={{ color: "#fcd34d" }}
            data-aos="zoom-in"
          >
            Copyright Registration
          </h1>
          <p className="lead" data-aos="zoom-in">
            Protect your original work, ensure your rights, and safeguard your
            creative expression.
          </p>
          <a
            href="#contact"
            className="btn btn-warning btn-lg mt-3"
            data-aos="zoom-in"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5 bg-light copyright-section">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Image */}
            <div className="col-md-6 mb-4" data-aos="zoom-in">
              <img
                src="https://media.istockphoto.com/id/1352130435/photo/copyright-concept-author-rights-intellectual-property.webp?a=1&b=1&s=612x612&w=0&k=20&c=0JFrpJDmU1sg1UoCgKVjoKMwcxoRju4xIWcRuCo61eY="
                alt="Creative Protection"
                className="img-fluid rounded shadow"
              />
            </div>

            {/* Right Side Content */}
            <div className="col-md-6">
              <h2 className="fw-bold mb-3" data-aos="fade-left">
                What is Copyright?
              </h2>
              <p className="text-muted" data-aos="fade-left">
                Copyright is a legal right that protects your original creative
                works such as{" "}
                <strong>
                  books, music, films, software, paintings, and art
                </strong>
                . It gives you exclusive control to reproduce, distribute,
                adapt, and publicly display your work. This ensures that no one
                can copy or use your creations without your permission.
              </p>

              <h5 className="fw-semibold mt-4 mb-3" data-aos="fade-left">
                Key Benefits:
              </h5>
              <ul className="list-unstyled" data-aos="fade-left">
                <li>✔ Safeguards your work from unauthorized duplication</li>
                <li>✔ Serves as strong legal proof of ownership</li>
                <li>✔ Enables licensing, royalties, and monetization</li>
                <li>✔ Strengthens your intellectual property portfolio</li>
              </ul>

              <p className="text-muted mt-3" data-aos="fade-left">
                In today’s digital world, where duplication and piracy are
                common, copyright acts as a <em>shield</em> to protect your
                creativity. It not only secures your rights but also ensures
                that you receive recognition and financial benefits from your
                hard work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Register Section */}
      <section className="py-5 unique-section">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Who Can Register Copyright?</h2>
          <p className="text-muted mb-5 fs-5">
            Copyright can be registered by individuals, businesses, or
            organizations who have created original works.
          </p>

          <div className="row g-4 justify-content-center">
            {[
              { title: "Authors & Writers", icon: "bi-journal-richtext" },
              { title: "Musicians & Artists", icon: "bi-music-note-beamed" },
              { title: "Software Developers", icon: "bi-code-slash" },
              { title: "Designers & Photographers", icon: "bi-camera-fill" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="col-lg-3 col-sm-6"
                data-aos="fade-down-right"
              >
                <div className="tilt-card h-100 text-center">
                  <div className="feature-icon mx-auto mb-3">
                    <i className={`bi ${item.icon} fs-2`}></i>
                  </div>
                  <h5 className="fw-bold">{item.title}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of Work Section */}
      {/* <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Types of Work Protected</h2>
          <div className="row text-center g-4">
            {[
              "Books & Literature",
              "Music & Lyrics",
              "Software & Code",
              "Paintings & Artwork",
              "Films & Videos",
              "Photographs",
            ].map((type, idx) => (
              <div key={idx} className="col-md-4">
                <div className="p-4 shadow-sm rounded h-100 bg-light">
                  <h6 className="fw-bold">{type}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Benefits Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">
            Benefits of Copyright Registration
          </h2>

          <div className="row g-4 align-items-start">
            {/* Left Column: List of benefits */}
            <div className="col-md-6">
              {[
                {
                  title: "Exclusive Rights",
                  desc: "Get complete control over your original creative work.",
                  icon: "bi-shield-check",
                },
                {
                  title: "Legal Protection",
                  desc: "Defend your work against misuse or plagiarism.",
                  icon: "bi-bank2",
                },
                {
                  title: "Monetization",
                  desc: "License or sell your work for commercial benefits.",
                  icon: "bi-cash-coin",
                },
                {
                  title: "Global Recognition",
                  desc: "Your work gains international protection.",
                  icon: "bi-globe2",
                },
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className={`d-flex align-items-start gap-4 mb-4 ${
                    idx % 2 === 0 ? "ms-md-4" : "" // shift every other item
                  }`}
                >
                  <div
                    className="benefit-icon d-flex align-items-center justify-content-center"
                    data-aos="fade-left"
                  >
                    <i className={`bi ${benefit.icon} fs-2`}></i>
                  </div>
                  <div className="benefit-text text-start">
                    <h5 className="fw-bold mb-1" data-aos="fade-left">
                      {benefit.title}
                    </h5>
                    <p className="text-muted mb-0" data-aos="fade-left">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Single Image */}
            <div className="col-md-6 text-center" data-aos="zoom-in">
              <img
                src="https://t4.ftcdn.net/jpg/14/17/69/93/360_F_1417699380_VK8wXWW00a5LDQ7c54IOheU9UlareTrx.jpg"
                alt="Copyright Illustration"
                className="img-fluid rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Documents Required Section */}
      {/* <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Documents Required</h2>
          <ul
            className="list-group list-group-flush mx-auto"
            style={{ maxWidth: "600px" }}
          >
            <li className="list-group-item">
              ✔ Copy of the work (manuscript, software code, artwork, etc.)
            </li>
            <li className="list-group-item">
              ✔ Author/Creator identity proof (Aadhar, Passport, etc.)
            </li>
            <li className="list-group-item">✔ Address proof</li>
            <li className="list-group-item">
              ✔ Power of Attorney (if filing through an agent)
            </li>
            <li className="list-group-item">✔ Payment receipt of govt. fees</li>
          </ul>
        </div>
      </section> */}

      {/* Process Section */}
      {/* <section className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">
            Copyright Registration Process
          </h2>
          <div className="row g-4">
            {[
              {
                step: "Step 1",
                title: "Submit Details",
                desc: "Provide information about your original work.",
              },
              {
                step: "Step 2",
                title: "Application Filing",
                desc: "We prepare and file your copyright application.",
              },
              {
                step: "Step 3",
                title: "Examination",
                desc: "The Registrar reviews and verifies your application.",
              },
              {
                step: "Step 4",
                title: "Certificate Issued",
                desc: "Receive your official copyright registration.",
              },
            ].map((process, idx) => (
              <div key={idx} className="col-md-3 col-sm-6">
                <div className="card h-100 border-0 shadow p-4 text-center rounded-4">
                  <h6 className="text-warning fw-bold">{process.step}</h6>
                  <h5 className="fw-bold">{process.title}</h5>
                  <p className="text-muted small">{process.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* FAQ Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">
            Frequently Asked Questions
          </h2>
          <div className="accordion" id="faqAccordion">
            {[
              {
                q: "How long does copyright last?",
                a: "Generally, copyright protection lasts for the lifetime of the author plus 60 years after their death.",
              },
              {
                q: "Do I need to publish my work to get copyright?",
                a: "No. Copyright exists automatically when an original work is created and fixed in a tangible form.",
              },
              {
                q: "Is copyright valid internationally?",
                a: "Yes, India is a member of the Berne Convention, which provides global recognition for copyright.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="accordion-item" data-aos="zoom-in">
                <h2 className="accordion-header" id={`heading${idx}`}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse${idx}`}
                  >
                    {faq.q}
                  </button>
                </h2>
                <div
                  id={`collapse${idx}`}
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}

      <section
        className="cta-section py-5 text-center text-white mb-4"
        data-aos="zoom-in"
      >
        <div className="container">
          <h3 className="fw-bold cta-title">
            Ready to Protect Your Creative Work?
          </h3>
          <p className="cta-subtitle mt-3">
            Get in touch with us today to begin your copyright registration.
          </p>
          <a href="#contact" className="cta-btn mt-4">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default CopyrightPage;
