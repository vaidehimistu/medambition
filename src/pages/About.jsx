
import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  const principles = [
    {
      number: "01",
      title: "Students Come First",
      description:
        "Every student's goals, academic background and aspirations deserve individual attention."
    },
    {
      number: "02",
      title: "Clarity Over Confusion",
      description:
        "We simplify admission information so students and parents can make informed decisions."
    },
    {
      number: "03",
      title: "Honest Guidance",
      description:
        "We believe in realistic information, transparent communication and responsible guidance."
    },
    {
      number: "04",
      title: "A Wider Perspective",
      description:
        "We help families explore medical education opportunities in India and abroad."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Understand Your Goals",
      description:
        "We begin by understanding your academic profile, preferences and medical career aspirations."
    },
    {
      number: "02",
      title: "Explore Your Options",
      description:
        "Explore suitable medical education pathways in India and abroad."
    },
    {
      number: "03",
      title: "Make Informed Decisions",
      description:
        "Understand eligibility, admission requirements, fees and important considerations."
    },
    {
      number: "04",
      title: "Move Forward with Clarity",
      description:
        "Get guidance through the admission journey and understand the next steps."
    }
  ];

  return (
    <main className="about-page">

      {/* PAGE INTRO */}
      <section className="about-top">
        <div className="about-container">
          <span className="about-eyebrow">ABOUT MEDAMBITION</span>

          <h1>
            Every Dream Has a Beginning.
            <span> Every Journey Needs Direction.</span>
          </h1>

          <p>
            A medical career begins with an important decision.
            We help students and parents understand their options
            and approach medical admissions with greater clarity.
          </p>

          <div className="about-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="about-story">
        <div className="about-container about-story-grid">
          <div className="about-story-heading">
            <span className="about-eyebrow">OUR STORY</span>
            <h2>
              More Than Admissions.
              <span> A Journey Towards a Future in Medicine.</span>
            </h2>
          </div>

          <div className="about-story-content">
            <p>
              Choosing a medical college is one of the most important
              decisions in a student's academic journey. With different
              admission processes, eligibility requirements, fee
              structures and study destinations, finding the right
              information can feel overwhelming.
            </p>

            <p>
              MedAmbition was created to make this journey easier to
              understand. We focus on helping students and parents
              explore medical education opportunities in India and
              abroad with informed guidance and practical support.
            </p>

            <p>
              Our approach is centred on understanding individual
              aspirations, explaining available options and helping
              families take their next steps with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* OUR BELIEF */}
      <section className="about-belief">
        <div className="about-container about-belief-content">
          <span className="about-belief-label">OUR BELIEF</span>

          <h2>
            "The right decision begins with the right information."
          </h2>

          <p>
            Because a medical education decision is not just about
            choosing a college. It is about preparing for a future.
          </p>
        </div>
      </section>

      {/* OUR PRINCIPLES */}
      <section className="about-principles">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-eyebrow">WHAT GUIDES US</span>
            <h2>What Guides Everything We Do</h2>
            <p>
              The values behind the way we approach every student's
              medical admission journey.
            </p>
          </div>

          <div className="about-principles-grid">
            {principles.map((item) => (
              <article className="about-principle-card" key={item.number}>
                <span className="about-card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="about-process">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-eyebrow">OUR APPROACH</span>
            <h2>A Clearer Way to Move Forward</h2>
            <p>
              Every student's journey is different. Our approach
              focuses on making the important steps easier to understand.
            </p>
          </div>

          <div className="about-process-grid">
            {steps.map((step) => (
              <article className="about-process-card" key={step.number}>
                <span className="about-process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INDIA AND ABROAD */}
      <section className="about-perspective">
        <div className="about-container about-perspective-grid">
          <div className="about-perspective-card about-india">
            <span className="about-eyebrow">STUDY IN INDIA</span>
            <h2>Explore Medical Education Opportunities in India</h2>
            <p>
              Understand NEET-related admission pathways, counselling
              processes, eligibility requirements and college options.
              Make comparisons based on your academic profile and
              individual preferences.
            </p>
            <Link to="/courses" className="about-text-link">
              Explore Your Options <span>→</span>
            </Link>
          </div>

          <div className="about-perspective-card about-abroad">
            <span className="about-eyebrow">STUDY ABROAD</span>
            <h2>Discover Medical Education Beyond Borders</h2>
            <p>
              Explore international medical education opportunities
              while understanding university requirements, course
              structure, costs, recognition considerations and
              applicable regulations.
            </p>
            <Link to="/mbbs-russia" className="about-text-link">
              Explore Study Abroad <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">
        <div className="about-container about-purpose-grid">
          <div className="about-purpose-card">
            <span className="about-eyebrow">OUR MISSION</span>
            <h2>Make Medical Admission Guidance Easier to Understand</h2>
            <p>
              To help students and parents access clear, relevant
              information and understand their medical education
              opportunities through a supportive and transparent approach.
            </p>
          </div>

          <div className="about-purpose-card about-vision">
            <span className="about-eyebrow">OUR VISION</span>
            <h2>Helping Ambitions Find Their Direction</h2>
            <p>
              We aspire to be a trusted guidance partner for students
              exploring medical education opportunities in India and
              around the world.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="about-cta">
        <div className="about-container about-cta-content">
          <div>
            <span className="about-eyebrow">YOUR NEXT STEP STARTS HERE</span>
            <h2>Have Questions About Your Medical Admission Journey?</h2>
            <p>
              Speak with MedAmbition and explore the options available
              for your medical education journey.
            </p>
          </div>

          <Link to="/contact" className="about-cta-button">
            Talk to Our Team <span>→</span>
          </Link>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="about-disclaimer">
        <div className="about-container">
          <p>
            <strong>Important:</strong> Admission eligibility, counselling
            procedures, university recognition and regulatory requirements
            may change. Students should verify the latest applicable
            information with the relevant official authorities and
            institutions before making admission decisions.
          </p>
        </div>
      </section>

    </main>
  );
}

export default About;
