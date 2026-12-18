
import React, { useState } from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaArrowRight,
  FaGraduationCap
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("https://formspree.io/f/xnnljool", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _subject: "New MedAmbition Website Enquiry"
        })
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          interest: "",
          message: ""
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="ma-contact-section" id="contact">
      <div className="ma-contact-container">

        {/* Section Heading */}
        <div className="ma-contact-heading">
          <span className="ma-contact-tag">
            <FaGraduationCap /> LET'S CONNECT
          </span>

          <h2>
            Your Medical Dreams.
            <span> Our Guidance.</span>
          </h2>

          <p>
            Every medical admission journey begins with the right information.
            Tell us what you are looking for, and let's explore your options
            together.
          </p>
        </div>

        {/* Main Contact Layout */}
        <div className="ma-contact-layout">

          {/* Left Information Panel */}
          <div className="ma-contact-info">

            <div className="ma-contact-info-content">
              <span className="ma-contact-small-title">
                GET IN TOUCH
              </span>

              <h3>
                Let's Start a Conversation
              </h3>

              <p>
                Whether you are exploring MBBS in India or abroad,
                have questions about NEET counselling, or need help
                understanding admission options, we would love to hear
                from you.
              </p>

              <div className="ma-contact-details">

                <a href="tel:+919742809502" className="ma-contact-detail">
                  <div className="ma-contact-detail-icon">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <small>CALL US</small>
                    <strong>+91 97428 09502</strong>
                  </div>
                </a>

                <a
                  href="mailto:info@medambition.com"
                  className="ma-contact-detail"
                >
                  <div className="ma-contact-detail-icon">
                    <FaEnvelope />
                  </div>
                  <div>
                    <small>EMAIL US</small>
                    <strong>info@medambition.com</strong>
                  </div>
                </a>

                <div className="ma-contact-detail">
                  <div className="ma-contact-detail-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <small>LOCATION</small>
                    <strong>Bengaluru, Karnataka, India</strong>
                  </div>
                </div>

              </div>
            </div>

            <a
              href="https://wa.me/919742809502"
              target="_blank"
              rel="noopener noreferrer"
              className="ma-contact-whatsapp"
            >
              <FaWhatsapp />
              <span>
                <strong>Prefer WhatsApp?</strong>
                <small>Chat with us directly</small>
              </span>
              <FaArrowRight className="ma-contact-wa-arrow" />
            </a>

          </div>

          {/* Right Enquiry Form */}
          <div className="ma-contact-form-panel">

            <div className="ma-contact-form-heading">
              <h3>Send Us an Enquiry</h3>
              <p>
                Share a few details and let us know how we can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="ma-contact-form">

              <div className="ma-form-row">
                <div className="ma-form-group">
                  <label htmlFor="ma-name">Full Name *</label>
                  <input
                    id="ma-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </div>

                <div className="ma-form-group">
                  <label htmlFor="ma-email">Email Address *</label>
                  <input
                    id="ma-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </div>
              </div>

              <div className="ma-form-row">
                <div className="ma-form-group">
                  <label htmlFor="ma-phone">Mobile Number *</label>
                  <input
                    id="ma-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    maxLength={20}
                    pattern="[+0-9 ()-]{7,20}"
                    title="Enter a valid phone number"
                    required
                  />
                </div>

                <div className="ma-form-group">
                  <label htmlFor="ma-interest">Interested In *</label>
                  <select
                    id="ma-interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select your interest</option>
                    <option value="MBBS in India">MBBS in India</option>
                    <option value="MBBS Abroad">MBBS Abroad</option>
                    <option value="NEET Counselling">NEET Counselling</option>
                    <option value="College Selection">College Selection</option>
                    <option value="Other Admission Queries">Other Queries</option>
                  </select>
                </div>
              </div>

              <div className="ma-form-group">
                <label htmlFor="ma-message">Your Message *</label>
                <textarea
                  id="ma-message"
                  name="message"
                  placeholder="Tell us how we can help you..."
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={2000}
                  required
                />
              </div>

              <button
                type="submit"
                className="ma-contact-submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Submit Enquiry"}
                {!loading && <FaArrowRight />}
              </button>

              {status === "success" && (
                <p className="ma-form-success" role="status">
                  Thank you! Your enquiry has been submitted successfully.
                </p>
              )}

              {status === "error" && (
                <p className="ma-form-error" role="alert">
                  Something went wrong. Please try again or contact us on WhatsApp.
                </p>
              )}

              <p className="ma-contact-privacy">
                Your details will be used to respond to your enquiry.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
