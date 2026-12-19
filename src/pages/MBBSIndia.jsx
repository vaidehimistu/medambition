
import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Target,
  ShieldCheck,
  Wallet,
  ClipboardCheck,
  Users,
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  BookOpen,
  Building2,
} from "lucide-react";

import "./MBBSIndia.css";

const services = [
  {
    icon: Target,
    title: "Personalised Admission Assessment",
    description:
      "We understand your NEET performance, academic profile, category, domicile and preferences before discussing suitable admission pathways.",
  },
  {
    icon: Building2,
    title: "College Shortlisting",
    description:
      "Explore relevant government, private and deemed university options based on eligibility, counselling rules, location and your preferences.",
  },
  {
    icon: Wallet,
    title: "Fee & Budget Clarity",
    description:
      "Understand tuition fees, hostel charges, other expenses and the applicable fee structure before making a financial commitment.",
  },
  {
    icon: ClipboardCheck,
    title: "Counselling Guidance",
    description:
      "Get help understanding registration, choice filling, preference order, allotment and reporting requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Informed College Decisions",
    description:
      "Learn what to verify about college recognition, facilities, clinical exposure, internship arrangements and official admission procedures.",
  },
  {
    icon: Users,
    title: "Parent & Student Support",
    description:
      "Discuss your questions with guidance that keeps both student aspirations and family concerns in mind.",
  },
];

const steps = [
  "Share your NEET score and basic academic details.",
  "Discuss your eligibility, preferences and budget.",
  "Understand suitable college and counselling options.",
  "Review fees, rules and important documents.",
  "Make informed choices and follow the official admission process.",
];

function MbbsIndia() {
  const whatsappLink =
    "https://wa.me/919742809502?text=Hello%20MedAmbition%2C%20I%20would%20like%20personalised%20MBBS%20admission%20guidance%20in%20India.";

  return (
    <div className="mic-page">

      {/* CONVERSION HERO */}
      <section className="mic-hero">
        <div className="mic-hero-overlay"></div>

        <div className="mic-hero-content">
          <span className="mic-eyebrow">
            MBBS ADMISSION GUIDANCE IN INDIA
          </span>

          <h1>
            Your Dream of Becoming a Doctor
            <span> Deserves the Right Guidance.</span>
          </h1>

          <p>
            Confused about your NEET score, college options, fees or
            counselling? Let MedAmbition help you understand your
            available pathways and make informed admission decisions.
          </p>

          <div className="mic-hero-buttons">
            <Link to="/contact" className="mic-btn mic-btn-primary">
              Get Free Initial Counselling
              <ArrowRight size={19} />
            </Link>

            <a href={whatsappLink} target="_blank"
              rel="noopener noreferrer"
              className="mic-btn mic-btn-whatsapp">
              <MessageCircle size={19} />
              Chat on WhatsApp
            </a>
          </div>

          <div className="mic-trust-points">
            <span><CheckCircle2 /> Student-focused guidance</span>
            <span><CheckCircle2 /> Transparent discussions</span>
            <span><CheckCircle2 /> Informed college choices</span>
          </div>
        </div>
      </section>

      {/* STUDENT PROBLEM SECTION */}
      <section className="mic-problem">
        <div className="mic-container mic-problem-grid">
          <div>
            <span className="mic-label">DON'T NAVIGATE ADMISSIONS ALONE</span>
            <h2>
              One Admission Decision Can Shape Your Medical Career.
            </h2>
            <p>
              After NEET, students and parents often face several
              questions. Which colleges can I consider? What are the
              applicable fees? Which counselling authority should I
              register with? What should I check before accepting a seat?
            </p>
            <p>
              Getting clarity before making a decision can help you
              avoid confusion, missed requirements and unsuitable choices.
            </p>
          </div>

          <div className="mic-question-card">
            <h3>Are you looking for answers to these questions?</h3>
            {[
              "What options should I explore with my NEET score?",
              "Can I consider government and private colleges?",
              "How do AIQ and state counselling differ?",
              "What is the total cost of studying MBBS?",
              "How do I prepare my documents?",
              "What should I verify before selecting a college?",
            ].map((item, index) => (
              <div className="mic-question" key={index}>
                <CheckCircle2 size={19} />
                <span>{item}</span>
              </div>
            ))}
            <Link to="/contact"  className="mic-text-link">
              Let's discuss your options <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mic-services">
        <div className="mic-container">
          <div className="mic-heading">
            <span className="mic-label">HOW MEDAMBITION HELPS</span>
            <h2>More Than Just College Information</h2>
            <p>
              Get structured guidance at the important stages of your
              MBBS admission journey.
            </p>
          </div>

          <div className="mic-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div className="mic-service-card" key={index}>
                  <div className="mic-service-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPTIONS */}
      <section className="mic-options">
        <div className="mic-container">
          <div className="mic-heading">
            <span className="mic-label">EXPLORE YOUR PATHWAYS</span>
            <h2>Understand Your MBBS Admission Options</h2>
            <p>
              Different colleges and seat categories have different
              eligibility rules, fee structures and counselling procedures.
              Understand the differences before deciding.
            </p>
          </div>

          <div className="mic-option-grid">
            <div className="mic-option-card">
              <div className="mic-option-icon"><GraduationCap /></div>
              <h3>Government Medical Colleges</h3>
              <p>
                Explore applicable All India Quota and state quota
                opportunities, eligibility criteria and counselling rules.
              </p>
            </div>

            <div className="mic-option-card">
              <div className="mic-option-icon"><Building2 /></div>
              <h3>Private Medical Colleges</h3>
              <p>
                Understand available seat categories, state-specific
                admission procedures and the complete fee structure.
              </p>
            </div>

            <div className="mic-option-card">
              <div className="mic-option-icon"><BookOpen /></div>
              <h3>Deemed Universities</h3>
              <p>
                Explore participating institutions, applicable eligibility,
                fee details and MCC counselling requirements.
              </p>
            </div>
          </div>

          <div className="mic-note">
            <ShieldCheck size={23} />
            <p>
              <strong>Important:</strong> Admission depends on NEET
              qualification, applicable eligibility criteria, merit,
              seat availability and official counselling rules. No
              college seat or admission outcome is guaranteed by
              MedAmbition.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mic-process">
        <div className="mic-container">
          <div className="mic-heading">
            <span className="mic-label">YOUR JOURNEY WITH US</span>
            <h2>Five Steps Towards a More Informed Decision</h2>
            <p>
              A clear process helps you understand what to do next.
            </p>
          </div>

          <div className="mic-step-grid">
            {steps.map((step, index) => (
              <div className="mic-step" key={index}>
                <div className="mic-step-number">0{index + 1}</div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mic-why">
        <div className="mic-container mic-why-grid">
          <div>
            <span className="mic-label">WHY MEDAMBITION</span>
            <h2>Your Future Deserves Clarity, Not Confusion.</h2>
            <p>
              Choosing a medical college is a major academic and
              financial decision. We believe students and parents
              deserve clear explanations, realistic options and
              guidance they can understand.
            </p>
          </div>

          <div className="mic-why-list">
            {[
              "Guidance based on your individual profile",
              "Clear explanations of admission pathways",
              "Discussion of fees and other expenses",
              "Support in understanding counselling steps",
              "Focus on informed and responsible decisions",
              "A point of contact for your admission-related questions",
            ].map((item, index) => (
              <div key={index}>
                <CheckCircle2 size={21} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mic-final-cta">
        <div className="mic-final-content">
          <span className="mic-label">TAKE THE NEXT STEP</span>
          <h2>Let's Understand Your MBBS Options Together.</h2>
          <p>
            Share your NEET details and preferences with us.
            Start with an initial conversation and understand
            which admission pathways may be relevant to you.
          </p>

          <div className="mic-final-buttons">
            <Link to="/contact" className="mic-btn mic-btn-light">
              Request Counselling <ArrowRight size={19} />
            </Link>

            <a href="tel:+919742809502" className="mic-btn mic-btn-outline">
              <Phone size={18} /> +91 97428 09502
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default MbbsIndia;
