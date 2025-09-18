import React, { useState } from "react";
import "../Components/Contact.css";

function Contact() {
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div
      className="contact-page"
      style={{
        backgroundImage: `url('https://wallpaperaccess.com/full/5651990.jpg')`,
      }}
      id="contact"
    >
      <div className="container py-5 mt-5">
        <h2 className="text-center fw-bold mb-2 text-white">Contact Us</h2>
        <p className="text-center mb-5 text-white">
          Any question or remarks? Just write us a message!
        </p>

        <div className="row g-4 align-items-stretch">
          {/* Left side - Contact Info */}
          <div className="col-md-5">
            <div className="contact-info p-4 rounded-4 text-white h-100">
              <h4 className="fw-bold mb-3">Contact Information</h4>
              <p>Say something to start a live chat!</p>
              <p>
                <i className="bi bi-telephone-fill me-2"></i> 8220052520
              </p>
              <p>
                <i className="bi bi-envelope-fill me-2"></i> info@gmail.com
              </p>
              <p>
                <i className="bi bi-geo-alt-fill me-2"></i> 1/146, Poonamallee
                High Rd, opposite TRISHAN CERAMICS, Adayalampet, Vanagaram,
                Chennai, Tamil Nadu 600095
              </p>

              <div className="social-icons mt-4">
                <a href="#">
                  <i className="bi bi-twitter me-3"></i>
                </a>
                <a href="#">
                  <i className="bi bi-instagram me-3"></i>
                </a>
                <a href="#">
                  <i className="bi bi-discord"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="col-md-7">
            <form
              className="contact-form p-4 rounded-4 bg-white h-100 d-flex flex-column"
              onSubmit={handleSubmit}
            >
              <div className="row mb-3">
                <div className="col">
                  <label>First Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your First Name"
                    required
                  />
                </div>
                <div className="col">
                  <label>Last Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your Last Name"
                    required
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="example@mail.com"
                    required
                  />
                </div>
                <div className="col">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="+1 012 3456 789"
                  />
                </div>
              </div>

              <div className="mb-3 flex-grow-1">
                <label>Message</label>
                <textarea
                  className="form-control h-100"
                  rows="4"
                  placeholder="Write your message..."
                  required
                ></textarea>
              </div>
<br/>
              <button type="submit" className="btn btn-dark mt-auto">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content text-center p-4 rounded-4">
            <div className="check-icon mb-3">✔</div>
            <h4 className="fw-bold mb-2">Success</h4>
            <p>Your message has been sent successfully!</p>
            <button className="btn btn-primary mt-3" onClick={closeModal}>
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contact;
