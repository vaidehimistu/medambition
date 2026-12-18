
import React from "react";
import {
  MessageCircle,
  ClipboardCheck,
  GraduationCap,
  FileText,
  BadgeCheck,
  Headset,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./StepsSection.css";

function StepsSection() {
  const steps = [
    {
      number: "01",
      icon: <MessageCircle />,
      title: "Free Initial Consultation",
      description:
        "Discuss your medical education goals, NEET status, preferences and admission requirements with our guidance team.",
    },
    {
      number: "02",
      icon: <ClipboardCheck />,
      title: "Student Profile Assessment",
      description:
        "We understand your academic background, eligibility, budget and preferred study destination to guide your next steps.",
    },
    {
      number: "03",
      icon: <GraduationCap />,
      title: "College & University Selection",
      description:
        "Explore suitable medical colleges in India and universities abroad based on your preferences and eligibility.",
    },
    {
      number: "04",
      icon: <FileText />,
      title: "Application & Documentation",
      description:
        "Get assistance with application procedures, document preparation and important admission requirements.",
    },
    {
      number: "05",
      icon: <BadgeCheck />,
      title: "Admission Guidance",
      description:
        "Receive guidance through admission formalities, offer review and the next steps required by your chosen institution.",
    },
    {
      number: "06",
      icon: <Headset />,
      title: "Continued Student Support",
      description:
        "Get assistance with relevant post-admission formalities, including visa guidance for eligible overseas applicants.",
    },
  ];

  const benefits = [
    "Guidance for India and abroad",
    "Personalized student support",
    "College selection assistance",
    "Admission documentation guidance",
    "Support for students and parents",
    "Clear admission process guidance",
  ];

  return (
    <main className="steps-page">

      {/* ADMISSION PROCESS */}

      <section className="steps-process">
        <div className="steps-heading">
          <span className="steps-eyebrow">
            HOW WE HELP YOU
          </span>

          <h2>
            Your Medical Admission Journey,
            <span> Made Simpler</span>
          </h2>

          <p>
            From your first consultation to the next steps after admission,
            we provide structured guidance to help you make informed
            decisions about your medical education.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <div className="step-card-top">
                <span className="step-number">{step.number}</span>
                <div className="step-icon">{step.icon}</div>
              </div>

              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
              <div className="step-bottom-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE MEDAMBITION */}

      <section className="steps-benefits">
        <div className="benefits-content">
          <span className="steps-eyebrow">
            THE MEDAMBITION APPROACH
          </span>

          <h2>
            Guidance That Keeps
            <span> Your Goals in Focus</span>
          </h2>

          <p>
            Choosing a medical college is an important decision.
            We help students and parents understand available options,
            admission requirements and important next steps.
          </p>

          <div className="benefits-list">
            {benefits.map((benefit, index) => (
              <div className="benefit-item" key={index}>
                <CheckCircle2 size={19} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <Link to="/about" className="benefits-link">
            Know More About Us
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="benefits-visual">
          <div className="benefits-image-card">
            <div className="benefits-image-content">
              <GraduationCap size={55} />
              <h3>Your Ambition.<br />Our Guidance.</h3>
              <p>
                Helping students explore their medical education options.
              </p>
            </div>
          </div>

          <div className="benefits-floating-card">
            <CheckCircle2 size={24} />
            <div>
              <strong>Student-Focused</strong>
              <span>Personalized guidance</span>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}

      
<section className="steps-cta-section">
  <div className="steps-cta-content">
    <div className="steps-cta-text">
      <span className="steps-cta-label">TAKE THE FIRST STEP</span>

      <h2>Ready to Explore Your Medical Education Options?</h2>

      <p>
        Connect with MedAmbition for guidance on medical admissions
        in India and abroad.
      </p>
    </div>

    <Link to="/contact" className="steps-cta-button">
      Talk to Our Team
      <ArrowRight size={22} />
    </Link>
  </div>
</section>


    </main>
  );
}

export default StepsSection;
