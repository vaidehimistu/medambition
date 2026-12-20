
import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  X,
  Star,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  GraduationCap,
} from "lucide-react";

import "./Home.css";

import StepsSection from "./StepsSection";
import MissionVisionSection from "./MissionVisionSection";
import TopUniversitiesCarousel from "./TopUniversitiesCarousel";
import FaqSection from "./FaqSection";
import Contact from "./Contact";

import medical from "../assets/medical.jpg";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnnljool";


const indianColleges = [
  ["All India Institute of Medical Sciences", "New Delhi"],
  ["Christian Medical College", "Vellore"],
  ["Institute of Medical Sciences, BHU", "Varanasi"],
  ["Amrita Institute of Medical Sciences", "Kochi"],
  ["JIPMER", "Puducherry"],
  ["Kasturba Medical College", "Manipal"],
  ["King George's Medical University", "Lucknow"],
  ["Madras Medical College", "Chennai"],
  ["Sri Ramachandra Institute", "Chennai"],
  ["St. John's Medical College", "Bengaluru"],
  ["Aligarh Muslim University", "Aligarh"],
  ["Christian Medical College", "Ludhiana"],
  ["JSS Medical College", "Mysuru"],
  ["M. S. Ramaiah Medical College", "Bengaluru"],
  ["Government Medical College & Hospital", "Chandigarh"],
];

const countries = [
  "Russia",
  "Kazakhstan",
  "Georgia",
  "Uzbekistan",
  "Mauritius",
  "Nepal",
  "Bangladesh",
  "Kyrgyzstan",
  "Philippines",
  "Italy",
  "Germany",
  "Egypt",
];

function Home() {
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("enquiry");
  const [activePopup, setActivePopup] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    website: "",
  });

  useEffect(() => {
    if (location.state?.scrollTo) {
      const timer = setTimeout(() => {
        document
          .getElementById(location.state.scrollTo)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location]);
  useEffect(() => {
  const handleScroll = () => {
    setShowBackToTop(window.scrollY > 300);
  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  useEffect(() => {
    if (!activePopup) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") setActivePopup(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activePopup]);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.website.trim()) return;

    setSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          interest: form.interest,
          _subject: "New MedAmbition Website Enquiry",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result?.errors?.[0]?.message ||
            "Your enquiry could not be submitted. Please try again."
        );
      }

      setSuccessMessage(
        "Thank you! Your enquiry has been submitted. Our team will contact you shortly."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        interest: "",
        website: "",
      });
    } catch (error) {
      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const closePopup = () => setActivePopup(null);

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="home-hero"
        style={{ "--hero-image": `url(${medical})` }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-inner">
          {/* LEFT CONTENT */}
          <div className="hero-left-content">
            <div className="hero-rating">
              <Star size={16} />
              <span>Medical Admission Guidance</span>
            </div>

            <h1>
              Your <span>Dream</span> of Becoming a Doctor Starts Here
            </h1>

            <p className="hero-description">
              Explore MBBS admission opportunities in India and abroad.
              Get expert guidance for your medical education journey,
              from choosing universities to understanding the admission process.
            </p>

            <div className="hero-benefits">
              <div className="benefit-items">
                <CheckCircle />
                <span>India & Abroad Options</span>
              </div>

              <div className="benefit-items">
                <CheckCircle />
                <span>University Selection Guidance</span>
              </div>

              <div className="benefit-items">
                <CheckCircle />
                <span>Admission Assistance</span>
              </div>

              <div className="benefit-items">
                <CheckCircle />
                <span>Student & Parent Support</span>
              </div>

              <div className="benefit-items">
                <CheckCircle />
                <span>Documentation Guidance</span>
              </div>

              <div className="benefit-items">
                <CheckCircle />
                <span>Application Process Support</span>
              </div>
            </div>

            <button
              className="hero-consultation-btn"
              onClick={() =>
                document
                  .getElementById("hero-enquiry")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" })
              }
            >
              Book Your Free Consultation
              <ArrowRight size={19} />
            </button>

            <div className="hero-explore-links">
              <button onClick={() => setActivePopup("india")}>
                Explore MBBS Colleges in India
              </button>

              <span>|</span>

              <button onClick={() => setActivePopup("abroad")}>
                Explore MBBS Abroad
              </button>
            </div>
          </div>

          {/* RIGHT ENQUIRY CARD */}
          <div className="hero-form-area" id="hero-enquiry">
            <div className="hero-seats-label">Admissions Enquiry</div>

            <div className="hero-form-tabs">
              <button
                className={activeTab === "enquiry" ? "active" : ""}
                onClick={() => setActiveTab("enquiry")}
                type="button"
              >
                <Mail size={16} />
                Enquiry Form
              </button>

              <button
                className={activeTab === "contact" ? "active" : ""}
                onClick={() => setActiveTab("contact")}
                type="button"
              >
                <Phone size={16} />
                Quick Contact
              </button>
            </div>

            <div className="hero-form-card">
              {activeTab === "enquiry" ? (
                <>
                  <div className="form-card-heading">
                    <h2>Start Your MBBS Journey Today</h2>
                    <p>
                      Fill in your details and our counselling team
                      will get back to you.
                    </p>
                  </div>

                  {successMessage ? (
                    <div className="hero-form-success" role="status">
                      <CheckCircle size={48} />
                      <h3>Thank You!</h3>
                      <p>{successMessage}</p>
                      <button
                        type="button"
                        onClick={() => setSuccessMessage("")}
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form
                      className="hero-enquiry-form"
                      onSubmit={handleSubmit}
                    >
                      <label htmlFor="hero-name">Full Name</label>
                      <input
                        id="hero-name"
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />

                      <label htmlFor="hero-email">Email Address</label>
                      <input
                        id="hero-email"
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        maxLength={150}
                        required
                      />

                      <label htmlFor="hero-phone">Phone Number</label>
                      <input
                        id="hero-phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        pattern="[0-9+\-\s()]{8,20}"
                        title="Enter a valid phone number"
                        required
                      />

                      <label htmlFor="hero-interest">I'm Interested In</label>
                      <select
                        id="hero-interest"
                        name="interest"
                        value={form.interest}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select your interest</option>
                        <option value="MBBS in India">MBBS in India</option>
                        <option value="MBBS Abroad">MBBS Abroad</option>
                        <option value="NEET Counselling">NEET Counselling</option>
                        <option value="Dental">Dental</option>
                        <option value="Other">Other</option>
                      </select>

                      {/* Basic spam-trap field */}
                      <div className="hero-honeypot" aria-hidden="true">
                        <label htmlFor="hero-website">Website</label>
                        <input
                          id="hero-website"
                          type="text"
                          name="website"
                          tabIndex="-1"
                          autoComplete="off"
                          value={form.website}
                          onChange={handleChange}
                        />
                      </div>

                      {errorMessage && (
                        <p className="hero-form-error" role="alert">
                          {errorMessage}
                        </p>
                      )}

                      <button
                        className="hero-submit-btn"
                        type="submit"
                        disabled={submitting}
                      >
                        {submitting ? "Submitting..." : "Get Started Today"}
                        <ArrowRight size={19} />
                      </button>
                    </form>
                  )}

                  <div className="hero-form-footer">
                    <div className="student-avatar">
                      <GraduationCap size={22} />
                    </div>
                    <span>
                      Speak with our team about your admission options
                    </span>
                  </div>
                </>
              ) : (
                <div className="quick-contact-content">
                  <div className="quick-contact-icon">
                    <MessageCircle size={34} />
                  </div>

                  <h2>Talk to MedAmbition</h2>
                  <p>
                    Have questions about MBBS admissions in India or abroad?
                    Contact our team directly.
                  </p>

                  <a
                    className="quick-contact-whatsapp"
                    href="https://wa.me/917019859498?text=Hello%20MedAmbition%2C%20I%20would%20like%20to%20know%20about%20MBBS%20admissions."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={19} />
                    Chat on WhatsApp
                  </a>

                  <a
                    className="quick-contact-phone"
                    href="tel:+917019859498"
                  >
                    <Phone size={18} />
                    +91 97428 09502
                  </a>

                  <a
                    className="quick-contact-email"
                    href="mailto:info@medambition.com"
                  >
                    <Mail size={18} />
                    info@medambition.com
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* INDIA COLLEGES POPUP */}
      {activePopup === "india" && (
        <div className="popup-overlay" onClick={closePopup}>
          <div
            className="popup-box college-popup"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="india-popup-title"
          >
            {/* RED CLOSE X */}
<button
  type="button"
  className="modal-close"
  onClick={closePopup}
  aria-label="Close form"
>
  <X
    size={23}
    strokeWidth={3}
    color="#e32636"
  />
</button>

            <h2 id="india-popup-title">MBBS Colleges in India</h2>
            <p className="subtext">
              Explore some well-known medical institutions in India.
            </p>

            <div className="college-list">
              <table>
                <thead>
                  <tr>
                    <th>College Name</th>
                    <th>Location</th>
                  </tr>
                </thead>
                <tbody>
                  {indianColleges.map(([college, city], index) => (
                    <tr key={`${college}-${city}-${index}`}>
                      <td>{college}</td>
                      <td>{city}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="popup-note">
              Always verify current recognition, eligibility and seat
              availability before applying.
            </p>
          </div>
        </div>
      )}

      {/* ABROAD COUNTRIES POPUP */}
      {activePopup === "abroad" && (
        <div className="popup-overlay" onClick={closePopup}>
          <div
            className="popup-box abroad-popup"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="abroad-popup-title"
          >
            <button
  type="button"
  className="modal-close"
  onClick={closePopup}
  aria-label="Close form"
>
  <X
    size={23}
    strokeWidth={3}
    color="#e32636"
  />
</button>

            <h2 id="abroad-popup-title">Explore MBBS Abroad</h2>
            <p className="subtext">
              Explore international medical education destinations.
            </p>

            <div className="abroad-grid">
              {countries.map((country) => (
                <div className="country-item" key={country}>
                  {country === "Russia" ? (
                    <Link
                      to="/mbbs-russia"
                      onClick={closePopup}
                      className="country-link"
                    >
                      {country}
                      <ArrowRight size={15} />
                    </Link>
                  ) : (
                    <span>{country}</span>
                  )}
                </div>
              ))}
            </div>

            <p className="popup-note">
              Check university recognition, eligibility, fees and applicable
              regulations for the relevant admission year.
            </p>
          </div>
        </div>
      )}

      {/* OTHER HOMEPAGE SECTIONS */}
      <section id="services">
        <StepsSection />
      </section>

      <section id="vision">
        <MissionVisionSection />
      </section>

      <section id="courses">
        <TopUniversitiesCarousel />
      </section>

      <section id="faq">
        <FaqSection />
      </section>

      <section id="contact">
        <Contact />
      </section>

      {/* BACK TO TOP BUTTON */}
      {showBackToTop && (
  <button
    type="button"
    className="back-to-top"
    onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
    aria-label="Back to top"
  >
    ↑
  </button>
)}
    </>
  );
}

export default Home;
