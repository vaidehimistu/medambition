import React, { useState, useEffect } from "react";

import {
  X,
  Menu,
  Phone,
  ChevronRight,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  House,
  Info,
  BookOpen,
  Stethoscope,
  Globe,
  ShieldCheck,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";
import { NavLink } from "react-router-dom";

import logo from "../assets/logo.png";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const phoneNumber = "919742809502";

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61596242291148",
      icon: <Facebook size={16} />,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/YOUR_INSTAGRAM_USERNAME",
      icon: <Instagram size={16} />,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@YOUR_CHANNEL",
      icon: <Youtube size={16} />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/YOUR_COMPANY",
      icon: <Linkedin size={16} />,
    },
  ];

  const navLinks = [
    { label: "Home", path: "/", icon: <House size={19} /> },
    { label: "About Us", path: "/about", icon: <Info size={19} /> },
    { label: "Courses", path: "/courses", icon: <BookOpen size={19} /> },
    {
      label: "MBBS India",
      path: "/mbbs-india",
      icon: <Stethoscope size={19} />,
    },
    {
      label: "MBBS Abroad",
      path: "/mbbs-russia",
      icon: <Globe size={19} />,
    },
    { label: "Contact", path: "/contact", icon: <Phone size={19} /> },
    {
      label: "Privacy Policy",
      path: "/privacy-policy",
      icon: <ShieldCheck size={19} />,
    },
  ];

  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Delhi",
    "Other",
  ];

  const closeMenu = () => setMenuOpen(false);

  const toggleMenu = () => {
    setMenuOpen((previous) => !previous);
  };

  const openCounsellingForm = () => {
    closeMenu();
    setShowForm(true);
  };

  const closeCounsellingForm = () => {
    setShowForm(false);
  };

  // Close menu and modal with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        closeCounsellingForm();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling while modal is open
  useEffect(() => {
    if (showForm) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showForm]);

  // Submit enquiry through WhatsApp
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.trim();
    const phone = formData.get("phone")?.trim();
    const email = formData.get("email")?.trim() || "Not provided";
    const course = formData.get("course");
    const location = formData.get("location");
    const session = formData.get("session");

    const message = `
Hello MedAmbition,

I would like to enquire about medical admissions.

Name: ${name}
Phone: ${phone}
Email: ${email}
Course: ${course}
State: ${location}
Preferred Session: ${session}

Please contact me for admission guidance.
    `;

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    form.reset();
    closeCounsellingForm();
  };

  return (
    <>
      {/* TOP SOCIAL MEDIA BAR */}

      <div className="top-bar">
        <div className="top-bar-content">
          <div className="top-social-section">
            <span className="follow-label">Follow Us:</span>

            <div className="social-icons">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-icon ${social.name.toLowerCase()}`}
                  aria-label={`Visit MedAmbition on ${social.name}`}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <p className="announcement-text">
            <span className="announcement-dot" />
            Medical Admissions in India & Abroad
            <span className="announcement-divider">|</span>
            Expert Student & Parent Guidance
          </p>

          <div className="top-bar-actions">
            <a
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="top-whatsapp"
              aria-label="Contact MedAmbition on WhatsApp"
            >
              <FaWhatsapp />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}

      <header className="header-bar">
        <div className="header-container">
          {/* LOGO */}

          <NavLink
            to="/"
            className="logo-container"
            onClick={closeMenu}
            aria-label="MedAmbition Home"
          >
            <img
              src={logo}
              alt="MedAmbition - Medical Education"
              className="site-logo"
            />
          </NavLink>

          {/* NAVIGATION */}

          <nav
            id="main-navigation"
            className={`main-nav ${menuOpen ? "open" : ""}`}
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                <span className="mobile-nav-icon">
                  {link.icon}
                </span>

                <span className="mobile-nav-label">
                  {link.label}
                </span>

                <ChevronRight
                  className="mobile-nav-arrow"
                  size={17}
                />
              </NavLink>
            ))}

            <button
              type="button"
              className="mobile-book-btn"
              onClick={openCounsellingForm}
            >
              Book Free Counselling
              <ChevronRight size={17} />
            </button>
          </nav>

          {/* CONTACT DETAILS */}

          <div className="header-actions">
            <a
              href={`tel:+${phoneNumber}`}
              className="call-now"
            >
              <Phone size={19} />

              <span>
                <small>Call Us</small>
                +91 97428 09502
              </span>
            </a>

            <button
              type="button"
              className="header-book-btn"
              onClick={openCounsellingForm}
            >
              Get Counselling
              <ChevronRight size={18} />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* COUNSELLING MODAL */}

      {showForm && (
        <div
          className="modal-overlay"
          onClick={closeCounsellingForm}
        >
          <div
            className="modal-container"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="modal-eyebrow">
                  MEDAMBITION
                </span>

                <h2 id="modal-title">
                  Book Your Counselling Session
                </h2>

                <p>
                  Let us help you explore your medical education options.
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeCounsellingForm}
                aria-label="Close form"
              >
                <X size={22} />
              </button>
            </div>

            <form
              className="counselling-form"
              onSubmit={handleSubmit}
            >
              {/* NAME */}

              <div className="form-field">
                <label htmlFor="student-name">
                  Full Name *
                </label>

                <input
                  id="student-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>

              {/* PHONE AND EMAIL */}

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="student-phone">
                    Mobile Number *
                  </label>

                  <input
                    id="student-phone"
                    name="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="student-email">
                    Email Address
                  </label>

                  <input
                    id="student-email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* COURSE AND STATE */}

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="student-course">
                    Course Interested In *
                  </label>

                  <select
                    id="student-course"
                    name="course"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select Course
                    </option>

                    <option value="MBBS India">
                      MBBS in India
                    </option>

                    <option value="MBBS Abroad">
                      MBBS Abroad
                    </option>

                    <option value="BDS">
                      BDS
                    </option>

                    <option value="Other Healthcare Courses">
                      Other Healthcare Courses
                    </option>

                    <option value="PG Medical">
                      PG Medical
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="student-state">
                    Your State *
                  </label>

                  <select
                    id="student-state"
                    name="location"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select State
                    </option>

                    {states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* COUNSELLING MODE */}

              <div className="form-field">
                <label htmlFor="session-type">
                  Preferred Counselling Mode *
                </label>

                <select
                  id="session-type"
                  name="session"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select Session
                  </option>

                  <option value="Phone Call">
                    Phone Call
                  </option>

                  <option value="Video Call">
                    Video Call
                  </option>

                  <option value="Office Visit">
                    Office Visit
                  </option>
                </select>
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className="submit-btn"
              >
                <FaWhatsapp />
                Submit Enquiry on WhatsApp
              </button>

              <p className="form-note">
                Your enquiry will open in WhatsApp.
                Please send the prepared message to complete
                your enquiry.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
