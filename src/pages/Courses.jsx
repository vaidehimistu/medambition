
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUserMd,
  FaTooth,
  FaStethoscope,
  FaFlask,
  FaGraduationCap,
  FaGlobeAsia,
  FaUniversity,
  FaSearch,
  FaArrowRight,
  FaCheckCircle,
  FaClipboardList,
  FaFileAlt,
  FaPassport,
  FaComments,
  FaBookOpen,
  FaChartBar,
  FaChevronRight
} from "react-icons/fa";
import "./Courses.css";

const courseData = [
  {
    title: "MBBS",
    full: "Bachelor of Medicine and Bachelor of Surgery",
    category: "Medicine",
    icon: <FaUserMd />,
    description:
      "Explore undergraduate medical education opportunities in India and abroad, including eligibility, admission pathways and university selection.",
    tags: ["NEET", "India", "Abroad"],
    link: "/mbbs-russia"
  },
  {
    title: "BDS",
    full: "Bachelor of Dental Surgery",
    category: "Dental",
    icon: <FaTooth />,
    description:
      "Understand dental education pathways, eligibility requirements, college options and admission procedures.",
    tags: ["Dental", "NEET", "India"],
    link: "/contact"
  },
  {
    title: "BAMS",
    full: "Bachelor of Ayurvedic Medicine and Surgery",
    category: "AYUSH",
    icon: <FaStethoscope />,
    description:
      "Explore Ayurveda education pathways and understand applicable entrance, eligibility and counselling requirements.",
    tags: ["AYUSH", "NEET", "India"],
    link: "/contact"
  },
  {
    title: "BHMS",
    full: "Bachelor of Homoeopathic Medicine and Surgery",
    category: "AYUSH",
    icon: <FaStethoscope />,
    description:
      "Learn about homoeopathic medical education, course eligibility and relevant admission pathways.",
    tags: ["AYUSH", "NEET", "India"],
    link: "/contact"
  },
  {
    title: "BUMS",
    full: "Bachelor of Unani Medicine and Surgery",
    category: "AYUSH",
    icon: <FaFlask />,
    description:
      "Explore Unani medical education and understand the applicable admission and eligibility requirements.",
    tags: ["AYUSH", "NEET", "India"],
    link: "/contact"
  },
  {
    title: "BVSc & AH",
    full: "Bachelor of Veterinary Science and Animal Husbandry",
    category: "Other",
    icon: <FaGraduationCap />,
    description:
      "Explore veterinary education and understand the relevant entrance examination and admission options.",
    tags: ["Veterinary", "India", "Career"],
    link: "/contact"
  },
  {
    title: "Allied Health Sciences",
    full: "Healthcare and clinical support programmes",
    category: "Other",
    icon: <FaFlask />,
    description:
      "Explore selected healthcare programmes such as medical laboratory technology, medical imaging and other allied health disciplines.",
    tags: ["Healthcare", "Clinical", "Career"],
    link: "/contact"
  },
  {
    title: "Nursing",
    full: "Nursing and patient care programmes",
    category: "Other",
    icon: <FaUserMd />,
    description:
      "Understand nursing education pathways, course options and admission requirements.",
    tags: ["Healthcare", "Nursing", "Career"],
    link: "/contact"
  }
];

const countries = [
  { name: "Russia", route: "/mbbs-russia", description: "Explore medical university options and admission requirements." },
  { name: "Kazakhstan", route: "/contact", description: "Understand university options, eligibility and costs." },
  { name: "Georgia", route: "/contact", description: "Explore international medical education pathways." },
  { name: "Uzbekistan", route: "/contact", description: "Review medical education options and university requirements." },
  { name: "Kyrgyzstan", route: "/contact", description: "Understand course structure and admission considerations." },
  { name: "Nepal", route: "/contact", description: "Explore medical education opportunities closer to India." },
  { name: "Bangladesh", route: "/contact", description: "Learn about medical admission pathways and requirements." },
  { name: "Italy", route: "/contact", description: "Explore relevant medical programmes and entrance requirements." }
];

const services = [
  {
    icon: <FaComments />,
    title: "Personalised Counselling",
    description:
      "Discuss academic background, NEET status, preferences and career goals."
  },
  {
    icon: <FaUniversity />,
    title: "College & University Selection",
    description:
      "Compare suitable institutions using relevant academic and practical considerations."
  },
  {
    icon: <FaChartBar />,
    title: "Counselling Information",
    description:
      "Understand counselling rounds, cut-offs, seat information and choice-filling processes."
  },
  {
    icon: <FaFileAlt />,
    title: "Application & Documentation",
    description:
      "Understand application requirements and prepare the documents needed for the process."
  },
  {
    icon: <FaPassport />,
    title: "Overseas Admission Guidance",
    description:
      "Understand university applications, visa requirements and pre-departure considerations."
  },
  {
    icon: <FaBookOpen />,
    title: "Admission Resources",
    description:
      "Access useful information to help students and parents make informed decisions."
  }
];

function Courses() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = ["All", "Medicine", "Dental", "AYUSH", "Other"];

  const filteredCourses = useMemo(() => {
    return courseData.filter((course) => {
      const matchesCategory =
        activeCategory === "All" ||
        course.category === activeCategory;

      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.full.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="ma-courses">

      {/* HERO */}
      <section className="ma-courses-hero">
        <div className="ma-courses-container ma-courses-hero-grid">
          <div className="ma-courses-hero-content">
            <span className="ma-courses-kicker">
              MEDICAL EDUCATION • INDIA & ABROAD
            </span>

            <h1>
              Explore Medical Courses.
              <span> Discover Your Path to a Healthcare Career.</span>
            </h1>

            <p>
              From MBBS and dental education to AYUSH and allied
              health sciences, explore courses, admission pathways
              and study opportunities with MedAmbition.
            </p>

            <div className="ma-courses-hero-buttons">
              <a href="#course-explorer" className="ma-course-btn">
                Explore Courses <FaArrowRight />
              </a>

              <Link to="/contact" className="ma-course-btn-outline">
                Talk to a Counsellor
              </Link>
            </div>

            <div className="ma-courses-trust-note">
              <FaCheckCircle />
              <span>Guidance for students and parents</span>
            </div>
          </div>

          <div className="ma-courses-hero-panel">
            <div className="ma-hero-panel-icon">
              <FaGraduationCap />
            </div>
            <span>YOUR MEDICAL EDUCATION JOURNEY</span>
            <h2>One ambition. Different pathways. Informed choices.</h2>
            <p>
              Understand your options before taking the next step.
            </p>
            <div className="ma-hero-panel-footer">
              <span>INDIA</span>
              <span>ABROAD</span>
              <span>HEALTHCARE</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK NAVIGATION */}
      <section className="ma-courses-quicknav">
        <div className="ma-courses-container">
          <a href="#course-explorer">Explore Courses <FaChevronRight /></a>
          <a href="#india-pathway">MBBS in India <FaChevronRight /></a>
          <a href="#abroad-pathway">MBBS Abroad <FaChevronRight /></a>
          <a href="#admission-support">Admission Support <FaChevronRight /></a>
          <a href="#course-faq">FAQs <FaChevronRight /></a>
        </div>
      </section>

      {/* COURSE EXPLORER */}
      <section className="ma-course-explorer" id="course-explorer">
        <div className="ma-courses-container">

          <div className="ma-courses-heading">
            <span className="ma-courses-kicker">COURSE DIRECTORY</span>
            <h2>Explore Medical & Healthcare Courses</h2>
            <p>
              Find a course that matches your interests and academic
              aspirations. Select a category or search below.
            </p>
          </div>

          <div className="ma-course-search">
            <FaSearch />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search MBBS, BDS, BAMS, Nursing..."
              aria-label="Search medical courses"
            />
          </div>

          <div className="ma-course-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="ma-course-results">
            Showing <strong>{filteredCourses.length}</strong> course options
          </div>

          <div className="ma-course-grid">
            {filteredCourses.map((course) => (
              <article className="ma-course-card" key={course.title}>
                <div className="ma-course-card-top">
                  <div className="ma-course-icon">{course.icon}</div>
                  <span>{course.category}</span>
                </div>

                <h3>{course.title}</h3>
                <h4>{course.full}</h4>
                <p>{course.description}</p>

                <div className="ma-course-tags">
                  {course.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link to={course.link} className="ma-course-card-link">
                  Explore Course <FaArrowRight />
                </Link>
              </article>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="ma-course-empty">
              <FaSearch />
              <h3>No matching courses found</h3>
              <p>Try another course name or select a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* INDIA PATHWAY */}
      <section className="ma-india-pathway" id="india-pathway">
        <div className="ma-courses-container ma-pathway-grid">
          <div className="ma-pathway-copy">
            <span className="ma-courses-kicker">STUDY IN INDIA</span>
            <h2>Understand Your Medical Admission Options in India</h2>
            <p>
              Medical admissions in India involve different counselling
              authorities, eligibility requirements, seat categories
              and admission procedures. Understanding the process
              can help students and parents make better-informed choices.
            </p>

            <ul>
              <li><FaCheckCircle /> NEET UG admission guidance</li>
              <li><FaCheckCircle /> All India and state counselling information</li>
              <li><FaCheckCircle /> Government, private and deemed college options</li>
              <li><FaCheckCircle /> Cut-off and seat matrix understanding</li>
              <li><FaCheckCircle /> Choice filling and admission planning</li>
            </ul>

            <Link to="/contact" className="ma-course-btn">
              Explore India Admissions <FaArrowRight />
            </Link>
          </div>

          <div className="ma-pathway-info">
            <div className="ma-pathway-info-heading">
              <FaUniversity />
              <div>
                <span>INDIA ADMISSION GUIDE</span>
                <h3>What Should You Research?</h3>
              </div>
            </div>

            {[
              "NEET score and eligibility",
              "College type and available seats",
              "Previous year closing ranks",
              "Tuition fees and other expenses",
              "Counselling schedule and choice filling",
              "College location and academic environment"
            ].map((item, index) => (
              <div className="ma-pathway-list-item" key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}

            <p className="ma-pathway-note">
              Previous-year cut-offs are indicative only and do not
              guarantee admission in a future counselling round.
            </p>
          </div>
        </div>
      </section>

      {/* ABROAD PATHWAY */}
      <section className="ma-abroad-pathway" id="abroad-pathway">
        <div className="ma-courses-container">

          <div className="ma-courses-heading">
            <span className="ma-courses-kicker">STUDY ABROAD</span>
            <h2>Explore Medical Education Around the World</h2>
            <p>
              Explore international medical education opportunities
              with attention to university requirements, course structure,
              costs and applicable Indian regulations.
            </p>
          </div>

          <div className="ma-country-grid">
            {countries.map((country) => (
              <article className="ma-country-card" key={country.name}>
                <div className="ma-country-icon">
                  <FaGlobeAsia />
                </div>
                <h3>{country.name}</h3>
                <p>{country.description}</p>
                <Link to={country.route}>
                  Explore {country.name} <FaArrowRight />
                </Link>
              </article>
            ))}
          </div>

          <div className="ma-abroad-note">
            <FaClipboardList />
            <p>
              Before choosing a foreign medical university, verify the
              applicable Foreign Medical Graduate Licentiate Regulations,
              eligibility requirements and institution-specific details
              with the relevant official authorities.
            </p>
          </div>
        </div>
      </section>

      {/* ADMISSION SUPPORT */}
      <section className="ma-admission-support" id="admission-support">
        <div className="ma-courses-container">

          <div className="ma-courses-heading">
            <span className="ma-courses-kicker">HOW MEDAMBITION HELPS</span>
            <h2>Guidance at Important Stages of Your Admission Journey</h2>
            <p>
              Understand the process, evaluate your choices and prepare
              for the next stage of your medical education journey.
            </p>
          </div>

          <div className="ma-service-grid">
            {services.map((service, index) => (
              <article className="ma-service-card" key={service.title}>
                <span className="ma-service-number">0{index + 1}</span>
                <div className="ma-service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSION JOURNEY */}
      <section className="ma-admission-journey">
        <div className="ma-courses-container">
          <div className="ma-courses-heading">
            <span className="ma-courses-kicker">YOUR NEXT STEPS</span>
            <h2>How to Begin Your Admission Journey</h2>
          </div>

          <div className="ma-journey-grid">
            <div><span>01</span><h3>Share Your Profile</h3><p>Tell us about your education, NEET status and interests.</p></div>
            <div><span>02</span><h3>Explore Options</h3><p>Understand relevant courses, destinations and requirements.</p></div>
            <div><span>03</span><h3>Compare Choices</h3><p>Review institutions, costs, eligibility and other considerations.</p></div>
            <div><span>04</span><h3>Plan Your Application</h3><p>Understand the process, documents and next steps.</p></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ma-course-faq" id="course-faq">
        <div className="ma-courses-container">
          <div className="ma-courses-heading">
            <span className="ma-courses-kicker">STUDENT & PARENT INFORMATION</span>
            <h2>Questions to Consider Before Choosing a Course</h2>
          </div>

          <div className="ma-faq-grid">
            <div>
              <h3>Is MBBS the only medical career option?</h3>
              <p>
                No. Students can explore other areas such as dentistry,
                AYUSH, veterinary science, nursing and allied health
                sciences, depending on their interests and eligibility.
              </p>
            </div>
            <div>
              <h3>Can I explore medical admissions abroad?</h3>
              <p>
                Yes. Students can research international medical
                programmes, subject to applicable eligibility and
                regulatory requirements.
              </p>
            </div>
            <div>
              <h3>How do I compare medical colleges?</h3>
              <p>
                Consider eligibility, fees, location, course structure,
                clinical exposure, facilities and applicable recognition
                requirements.
              </p>
            </div>
            <div>
              <h3>Does NEET matter for medical admissions abroad?</h3>
              <p>
                Indian students must carefully check the applicable
                NEET and foreign medical education requirements before
                taking admission abroad.
              </p>
            </div>
          </div>

          <div className="ma-faq-footer">
            <span>Have more questions?</span>
            <Link to="/contact">Ask MedAmbition <FaArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ma-courses-cta">
        <div className="ma-courses-container">
          <span className="ma-courses-kicker">LET'S DISCUSS YOUR OPTIONS</span>
          <h2>Your Medical Education Journey Deserves an Informed Start.</h2>
          <p>
            Share your academic profile and study preferences.
            Let's explore the available pathways together.
          </p>
          <Link to="/contact" className="ma-course-btn">
            Enquire Now <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="ma-courses-disclaimer">
        <div className="ma-courses-container">
          <p>
            <strong>Important information:</strong> Course availability,
            admission eligibility, entrance examination requirements,
            counselling procedures and regulatory conditions may change.
            Foreign medical education has specific requirements for Indian
            students. Always verify the latest rules and university details
            with the relevant official authorities before making a decision.
            MedAmbition provides guidance and does not guarantee admission,
            seat allotment, licensing or employment.
          </p>
        </div>
      </section>

    </main>
  );
}

export default Courses;
