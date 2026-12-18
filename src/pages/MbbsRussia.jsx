
import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Globe,
  Wallet,
  BookOpen,
  ShieldCheck,
  Home,
  CheckCircle,
  Phone,
  ArrowRight,
  Plane,
  FileText,
  Stethoscope,
} from "lucide-react";

import "./MbbsRussia.css";

function MbbsRussia() {
  const benefits = [
    {
      icon: <GraduationCap />,
      title: "Globally Recognized Degrees",
      description:
        "Explore medical universities with international recognition and appropriate eligibility for Indian graduates.",
    },
    {
      icon: <Wallet />,
      title: "Affordable Education",
      description:
        "Compare tuition fees and living expenses across different Russian medical universities.",
    },
    {
      icon: <BookOpen />,
      title: "English-Medium Programs",
      description:
        "Several universities offer English-medium academic programs.",
    },
    {
      icon: <ShieldCheck />,
      title: "Admission Guidance",
      description:
        "Get assistance with university selection, eligibility checks and admission documentation.",
    },
    {
      icon: <Home />,
      title: "Hostel Facilities",
      description:
        "Explore university accommodation and available Indian food facilities.",
    },
    {
      icon: <Stethoscope />,
      title: "Clinical Training",
      description:
        "Understand clinical training and internship arrangements at your chosen university.",
    },
  ];

  const universities = [
    {
      name: "Kabardino-Balkarian State University",
      tuition: "2,45,500 Rub",
      hostel: "12,000 Rub",
      budget: "17.56 Lakh",
    },
    {
      name: "Ural State Medical University",
      tuition: "2,60,000 Rub",
      hostel: "16,000 Rub",
      budget: "18.63 Lakh",
    },
    {
      name: "Kazan Federal University",
      tuition: "4,75,000 Rub",
      hostel: "18,000 Rub",
      budget: "31.03 Lakh",
    },
    {
      name: "Petrozavodsk University",
      tuition: "2,85,000 Rub",
      hostel: "18,000 Rub",
      budget: "19.64 Lakh",
    },
    {
      name: "Tver State Medical University",
      tuition: "3,50,000 Rub",
      hostel: "20,000 Rub",
      budget: "23.96 Lakh",
    },
  ];

  const admissionSteps = [
    {
      title: "Check Eligibility",
      description:
        "Check NEET qualification, academic marks and applicable admission requirements.",
      icon: <CheckCircle />,
    },
    {
      title: "Choose Your University",
      description:
        "Compare universities, recognition status, fees, language and clinical facilities.",
      icon: <GraduationCap />,
    },
    {
      title: "Submit Documents",
      description:
        "Prepare your passport, academic certificates, NEET scorecard and other required documents.",
      icon: <FileText />,
    },
    {
      title: "Admission Confirmation",
      description:
        "Complete the university application and follow the admission and visa process.",
      icon: <ShieldCheck />,
    },
    {
      title: "Travel to Russia",
      description:
        "Complete travel arrangements and university joining formalities.",
      icon: <Plane />,
    },
  ];

  return (
    <main className="mbbs-russia-page">

      {/* HERO SECTION */}

      <section className="russia-hero">
        <div className="russia-hero-content">

          <span className="russia-eyebrow">
            MEDICAL EDUCATION ABROAD
          </span>

          <h1>
            Study MBBS in <span>Russia</span> 2026-27
          </h1>

          <p>
            Explore medical education opportunities in Russia.
            Compare universities, tuition fees, accommodation
            and admission requirements with expert guidance
            from MedAmbition.
          </p>

          <div className="russia-hero-buttons">
            <Link to="/contact" className="russia-btn-primary">
              Get Free Counselling
              <ArrowRight size={19} />
            </Link>

            <a href="tel:+919742809502" className="russia-btn-outline">
              <Phone size={18} />
              Call Us
            </a>
          </div>

          <div className="russia-hero-points">
            <span>
              <CheckCircle size={17} />
              University Guidance
            </span>

            <span>
              <CheckCircle size={17} />
              Admission Support
            </span>

            <span>
              <CheckCircle size={17} />
              Student Assistance
            </span>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="russia-intro section-container">

        <div className="russia-section-heading">
          <span>YOUR MEDICAL CAREER</span>
          <h2>
            Why Choose Russia for MBBS?
          </h2>
          <p>
            Russia offers various medical education opportunities
            for international students. Understanding university
            recognition, eligibility and total expenses is essential
            before choosing your destination.
          </p>
        </div>

        <div className="russia-benefits-grid">

          {benefits.map((benefit, index) => (
            <article className="russia-benefit-card" key={index}>

              <div className="russia-benefit-icon">
                {benefit.icon}
              </div>

              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>

            </article>
          ))}

        </div>
      </section>

      {/* MBBS DETAILS */}

      <section className="russia-details-section">

        <div className="section-container">

          <div className="russia-section-heading">
            <span>COURSE INFORMATION</span>
            <h2>MBBS in Russia - Key Details</h2>
            <p>
              Important information to understand before
              applying to a Russian medical university.
            </p>
          </div>

          <div className="russia-details-grid">

            <div className="russia-detail-card">
              <span>Course Duration</span>
              <h3>6 Years*</h3>
            </div>

            <div className="russia-detail-card">
              <span>Eligibility</span>
              <h3>NEET Qualified*</h3>
            </div>

            <div className="russia-detail-card">
              <span>Teaching Medium</span>
              <h3>English*</h3>
            </div>

            <div className="russia-detail-card">
              <span>Estimated Tuition Budget</span>
              <h3>₹20-25 Lakhs*</h3>
            </div>

            <div className="russia-detail-card">
              <span>Living Expenses</span>
              <h3>₹10,000-15,000*</h3>
            </div>

            <div className="russia-detail-card">
              <span>Currency</span>
              <h3>Russian Ruble</h3>
            </div>

            <div className="russia-detail-card">
              <span>Popular Cities</span>
              <h3>Moscow, Kazan, Tver</h3>
            </div>

            <div className="russia-detail-card">
              <span>Clinical Training</span>
              <h3>University Based</h3>
            </div>

          </div>

          <p className="russia-disclaimer">
            *Course duration, eligibility, teaching language,
            tuition and living expenses vary by university and
            applicable regulations. Confirm the current details
            before admission.
          </p>

        </div>
      </section>

      {/* UNIVERSITY TABLE */}

      <section className="russia-universities section-container">

        <div className="russia-section-heading">
          <span>UNIVERSITY COMPARISON</span>
          <h2>Medical Universities in Russia 2026-27</h2>
          <p>
            Compare the indicative university fee information
            and estimated budgets listed below.
          </p>
        </div>

        <div className="russia-table-wrapper">

          <table className="russia-university-table">

            <thead>
              <tr>
                <th>University Name</th>
                <th>Tuition Fees</th>
                <th>Hostel Charges</th>
                <th>Total Budget</th>
              </tr>
            </thead>

            <tbody>
              {universities.map((university, index) => (
                <tr key={index}>
                  <td className="russia-university-name">
                    {university.name}
                  </td>

                  <td>{university.tuition}</td>

                  <td>{university.hostel}</td>

                  <td className="russia-budget">
                    ₹{university.budget}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

        <p className="russia-table-note">
          Note: Figures are retained from the supplied fee list
          and are indicative only. Confirm the latest official
          fee structure, currency conversion, hostel charges
          and complete course expenses directly with the university.
        </p>

      </section>

      {/* ADMISSION PROCESS */}

      <section className="russia-admission-section">

        <div className="section-container">

          <div className="russia-section-heading">
            <span>START YOUR JOURNEY</span>
            <h2>MBBS Admission Procedure</h2>
            <p>
              Understand the important stages involved
              in applying to a medical university in Russia.
            </p>
          </div>

          <div className="russia-admission-grid">

            {admissionSteps.map((step, index) => (
              <article
                className="russia-admission-card"
                key={index}
              >

                <div className="russia-step-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="russia-step-icon">
                  {step.icon}
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT CTA */}

      <section className="russia-contact-section">

        <div className="russia-contact-content">

          <span>MEDAMBITION STUDENT SUPPORT</span>

          <h2>
            Planning to Study MBBS in Russia?
          </h2>

          <p>
            Let our counselling team help you understand
            university options, eligibility, admission
            requirements and fee structures.
          </p>

          <div className="russia-contact-buttons">

            <Link to="/contact" className="russia-btn-white">
    Contact Our Experts
    <ArrowRight size={19} />
  </Link>

  <a
    href="https://wa.me/919742809502"
    target="_blank"
    rel="noopener noreferrer"
    className="russia-btn-whatsapp"
  >
    WhatsApp Us
  </a>

          </div>

          <p className="russia-contact-phone">
            Call: +91 97428 09502
          </p>

        </div>

      </section>

    </main>
  );
}

export default MbbsRussia;
