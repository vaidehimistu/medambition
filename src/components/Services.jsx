
import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Globe,
  ClipboardCheck,
  Building2,
  FileCheck,
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import "./Services.css";

const services = [
  {
    icon: GraduationCap,
    title: "MBBS Admission Guidance in India",
    description:
      "Get guidance on medical college options, eligibility, admission procedures and counselling pathways in India.",
    points: [
      "NEET eligibility guidance",
      "College selection assistance",
      "Admission and counselling guidance"
    ]
  },
  {
    icon: Globe,
    title: "MBBS Admission Abroad",
    description:
      "Explore international medical education opportunities and understand the admission process for studying MBBS abroad.",
    points: [
      "Country and university options",
      "Eligibility and admission guidance",
      "Application process assistance"
    ]
  },
  {
    icon: ClipboardCheck,
    title: "NEET Counselling Assistance",
    description:
      "Understand the medical admission counselling process and make informed choices based on your eligibility and preferences.",
    points: [
      "Counselling process guidance",
      "Choice filling assistance",
      "Admission procedure information"
    ]
  },
  {
    icon: Building2,
    title: "Medical College Selection",
    description:
      "Compare medical college options by considering important factors such as location, fees, facilities and eligibility.",
    points: [
      "College comparison",
      "Fee structure guidance",
      "University information"
    ]
  },
  {
    icon: FileCheck,
    title: "Admission Documentation Support",
    description:
      "Understand the documents and application requirements involved in medical admission procedures.",
    points: [
      "Document checklist guidance",
      "Application assistance",
      "Admission requirement information"
    ]
  },
  {
    icon: Users,
    title: "Student & Parent Counselling",
    description:
      "Receive guidance to help students and parents understand available medical education pathways and make informed decisions.",
    points: [
      "Personalised counselling",
      "Course and career discussions",
      "Admission planning support"
    ]
  }
];

function Services() {
  return (
    <main className="services-page">

      {/* HERO SECTION */}

      <section className="services-hero">
        <div className="services-hero-content">

          <span className="services-eyebrow">
            WHAT WE OFFER
          </span>

          <h1>
            Our Medical Admission
            <span> Guidance Services</span>
          </h1>

          <p>
            Your journey towards a medical career starts with the right
            guidance. MedAmbition helps students explore MBBS admission
            opportunities in India and abroad.
          </p>

          <div className="services-hero-buttons">
            <Link to="/contact" className="services-primary-btn">
              Get Counselling
              <ArrowRight size={18} />
            </Link>

            <Link to="/courses" className="services-secondary-btn">
              Explore Courses
            </Link>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="services-intro">
        <span className="section-label">
          MEDAMBITION
        </span>

        <h2>
          Supporting Your Medical Education Journey
        </h2>

        <p>
          Choosing the right medical education pathway is an important
          decision. We provide admission-related information and guidance
          to help students and parents understand their available options.
        </p>
      </section>

      {/* SERVICES GRID */}

      <section className="services-list-section">

        <div className="services-grid">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>

                <div className="service-icon">
                  <Icon size={29} strokeWidth={1.8} />
                </div>

                <span className="service-number">
                  0{index + 1}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <ul>
                  {service.points.map((point) => (
                    <li key={point}>
                      <CheckCircle size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="service-link"
                >
                  Enquire Now
                  <ArrowRight size={17} />
                </Link>

              </article>
            );
          })}

        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="services-cta">

        <div>
          <span>YOUR FUTURE STARTS HERE</span>

          <h2>
            Planning Your Medical Education Journey?
          </h2>

          <p>
            Connect with MedAmbition to discuss your medical admission
            options in India and abroad.
          </p>
        </div>

        <Link to="/contact" className="services-cta-btn">
          Talk to Our Team
          <ArrowRight size={18} />
        </Link>

      </section>

      {/* DISCLAIMER */}

      <section className="services-disclaimer">
        <p>
          <strong>Disclaimer:</strong> Admission eligibility, availability,
          fees and requirements are subject to applicable regulations
          and individual university or counselling authorities.
          Students should verify official admission information before
          making decisions.
        </p>
      </section>

    </main>
  );
}

export default Services;
