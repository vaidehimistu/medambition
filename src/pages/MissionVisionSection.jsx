
import React from "react";
import { Link } from "react-router-dom";
import {
  FaGlobeAsia,
  FaUserGraduate,
  FaHandsHelping,
  FaCheckCircle,
  FaArrowRight,
  FaUniversity,
} from "react-icons/fa";
import "./MissionVisionSection.css";

function MissionVisionSection() {
  const features = [
    {
      icon: <FaUserGraduate />,
      number: "01",
      title: "Personalised Student Guidance",
      description:
        "Every student's goals, academic background and preferences are different. We help students and parents explore suitable medical education options.",
    },
    {
      icon: <FaGlobeAsia />,
      number: "02",
      title: "Opportunities in India & Abroad",
      description:
        "Explore medical education pathways in India and international destinations, with guidance to understand available choices and requirements.",
    },
    {
      icon: <FaHandsHelping />,
      number: "03",
      title: "Admission Journey Support",
      description:
        "Get guidance through important admission stages, including applications, documentation and understanding the next steps.",
    },
  ];

  const benefits = [
    "Understand medical admission pathways in India and abroad",
    "Explore colleges and universities based on your preferences",
    "Understand eligibility and admission requirements",
    "Get guidance on application and documentation processes",
  ];

  return (
    <section className="mission-section">
      <div className="mission-container">

        {/* INTRODUCTION */}
        <div className="mission-intro">
          <span className="mission-eyebrow">
            ABOUT MEDAMBITION
          </span>

          <h2>
            Helping You Take the
            <span> Next Step Towards a Medical Career</span>
          </h2>

          <p>
            MedAmbition helps students and parents explore medical
            education opportunities in India and abroad. We provide
            personalised guidance to help you understand your options,
            make informed decisions and navigate the admission journey
            with greater confidence.
          </p>
        </div>

        {/* FEATURE CARDS */}
        <div className="mission-grid">
          {features.map((feature) => (
            <article className="mission-card" key={feature.number}>
              <div className="mission-card-top">
                <div className="mission-icon">
                  {feature.icon}
                </div>
                <span className="mission-number">
                  {feature.number}
                </span>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="mission-card-line"></div>
            </article>
          ))}
        </div>

        {/* GUIDANCE PANEL */}
        <div className="mission-guidance">
          <div className="mission-guidance-content">
            <span className="mission-eyebrow">
              MAKE AN INFORMED CHOICE
            </span>

            <h2>
              Exploring MBBS Abroad?
              <span> Know What Matters.</span>
            </h2>

            <p>
              Studying medicine abroad can be an option for some
              students. Before choosing a university, it is important
              to understand the eligibility criteria, course structure,
              total costs and applicable licensing requirements.
            </p>

            <ul className="mission-benefits-list">
              {benefits.map((benefit, index) => (
                <li key={index}>
                  <FaCheckCircle />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <Link to="/contact" className="mission-contact-link">
              Talk to Our Counselling Team
              <FaArrowRight />
            </Link>
          </div>

          <div className="mission-guidance-visual">
            <div className="mission-visual-circle mission-circle-one"></div>
            <div className="mission-visual-circle mission-circle-two"></div>

            <div className="mission-visual-content">
              <FaUniversity className="mission-university-icon" />

              <span>YOUR FUTURE IN MEDICINE</span>

              <h3>
                Explore.
                <br />
                Understand.
                <br />
                Decide.
              </h3>

              <p>
                The right guidance starts with the right information.
              </p>
            </div>

            <div className="mission-floating-label">
              <FaCheckCircle />
              <div>
                <strong>Student-focused</strong>
                <span>Guidance at every step</span>
              </div>
            </div>
          </div>
        </div>

        {/* MISSION */}
        <div className="mission-statement">
          <div className="mission-statement-icon">
            <FaHandsHelping />
          </div>

          <div>
            <span className="mission-eyebrow">
              OUR MISSION
            </span>

            <h3>
              Making Medical Education Choices Clearer and More Accessible
            </h3>

            <p>
              Our mission is to help aspiring medical students and
              their families make informed education decisions through
              transparent information, personalised guidance and
              continued support throughout the admission journey.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default MissionVisionSection;
