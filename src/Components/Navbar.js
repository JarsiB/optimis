import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../App.css";
import { Link } from "react-router-dom";
// import { Link } from "react-router-dom";


function Navbar() {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg fixed-top"
        style={{ backgroundColor: "#f2f9f9ff" }}
      >
        <div className="container-fluid">
          {/* Left: Logo */}
          <a
            className="navbar-brand d-flex flex-column align-items-center"
            href="#home"
            style={{ marginLeft: "20px" }}
          >
            <img src="/lo.png" alt="Company Logo" style={{ height: "60px" }} />
            <span
              style={{
                fontSize: "14px",
                fontWeight: "600",
                color: "#000",
                textAlign: "center",
              }}
            >
              Training and Development India Pvt. Ltd.
            </span>
          </a>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Center: Nav Links */}
          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarNav"
          >
            <ul className="navbar-nav">
              {/* Home */}
              <li className="nav-item" style={{ margin: "0 10px" }}>
                <a
                  className="nav-link text-black"
                  href="/"
                  style={{ fontSize: "18px", fontWeight: "600" }}
                >
                  Home
                </a>
              </li>

              {/* Web Dev Dropdown */}
              <li className="nav-item dropdown" style={{ margin: "0 10px" }}>
                <a
                  className="nav-link dropdown-toggle text-black"
                  href="#webdev"
                  id="webDevDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ fontSize: "18px", fontWeight: "600" }}
                >
                  <span>Web Dev</span>
                </a>

                <ul className="dropdown-menu" aria-labelledby="webDevDropdown">
                  <li>
                    <Link className="dropdown-item" to="/static">
                      Static Website
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/dynamic">
                      Dynamic Website
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/e-commerce">
                      E-Commerce Website
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown" style={{ margin: "0 10px" }}>
                <a
                  className="nav-link dropdown-toggle text-black"
                  href="#webdev"
                  id="webDevDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ fontSize: "18px", fontWeight: "600" }}
                >
                  <span>Mobile App</span>
                </a>

                <ul className="dropdown-menu" aria-labelledby="webDevDropdown">
                  <li>
                    <Link className="dropdown-item" to="/android">
                      Android App
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/ios">
                      IOS
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown" style={{ margin: "0 10px" }}>
                <a
                  className="nav-link dropdown-toggle text-black"
                  href="#webdev"
                  id="webDevDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ fontSize: "18px", fontWeight: "600" }}
                >
                  <span>Digital Marketing</span>
                </a>

                <ul className="dropdown-menu" aria-labelledby="webDevDropdown">
                  <li>
                    <Link className="dropdown-item" to="/seo">
                      SEO
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/media">
                      Soical Media Marketing
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown" style={{ margin: "0 10px" }}>
                <a
                  className="nav-link dropdown-toggle text-black"
                  href="#webdev"
                  id="webDevDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ fontSize: "18px", fontWeight: "600" }}
                >
                  <span>Branding</span>
                </a>

                <ul className="dropdown-menu" aria-labelledby="webDevDropdown">
                  <li>
                    <Link className="dropdown-item" to="/logo">
                      Logo Creation
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/brochure">
                      Brochure Creation
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/copy">
                      Copyright
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/trade">
                      Trademarks Registration
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown" style={{ margin: "0 10px" }}>
                <a
                  className="nav-link dropdown-toggle text-black"
                  href="#webdev"
                  id="webDevDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ fontSize: "18px", fontWeight: "600" }}
                >
                  <span>Products</span>
                </a>

                <ul className="dropdown-menu" aria-labelledby="webDevDropdown">
                  <li>
                    <Link className="dropdown-item" to="/crm">
                      CRM
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/chat">
                      Chat Bot
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown" style={{ margin: "0 10px" }}>
                <a
                  className="nav-link dropdown-toggle text-black"
                  href="#webdev"
                  id="webDevDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ fontSize: "18px", fontWeight: "600" }}
                >
                  <span>Other Services</span>
                </a>

                <ul className="dropdown-menu" aria-labelledby="webDevDropdown">
                  <li>
                    <Link className="dropdown-item" to="/dregist">
                      Domain Registration
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/dtransfer">
                      Domain Transfer
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/host">
                      Hosting
                    </Link>
                  </li>
                </ul>
              </li>
              {/*  */}

              <li className="nav-item">
                <Link
                  to="/contact"
                  className="nav-link text-black"
                  style={{ fontSize: "18px", fontWeight: "800" }}
                >
                  <span style={{ fontWeight: "600" }}>Contact</span>
                </Link>
              </li>

              {/* Other Nav Links */}
              {[
                // { name: "Mobile App", href: "#mobileapp" },
                // { name: "Digital Marketing", href: "#digital" },
                // { name: "Branding", href: "#branding" },
                // { name: "Products", href: "#products" },
                // { name: "Other Services", href: "#services" },
                // { name: "Contact", href: "#contact" },
              ].map((link, index) => (
                <li
                  key={index}
                  className="nav-item"
                  style={{ margin: "0 10px" }}
                >
                  <a
                    className="nav-link text-black"
                    href={link.href}
                    style={{ fontSize: "18px", fontWeight: "600" }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Logo */}
          <div className="d-flex">
            <a className="navbar-brand d-flex align-items-center" href="#home">
              <img
                src="/img2.jpg"
                alt="Company Logo"
                style={{ height: "80px", width: "90px" }}
              />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
