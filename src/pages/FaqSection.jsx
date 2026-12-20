
import React, { useMemo, useRef, useState, useEffect } from "react";
import {
  FaSearch,
  FaChevronDown,
  FaGraduationCap,
  FaGlobeAsia,
  FaUniversity,
  FaClipboardCheck,
  FaComments,
  FaWhatsapp,
  FaArrowRight,
  FaExternalLinkAlt,
  FaQuestionCircle,
  FaBookOpen,
  FaUserGraduate
} from "react-icons/fa";

import "./FaqSection.css";

const categories = [
  "All Questions",
  "MBBS in India",
  "NEET Counselling",
  "College Selection",
  "MBBS Abroad",
  "Fees & Documents"
];

const faqData = [
  {
    category: "MBBS in India",
    question: "What are the eligibility requirements for MBBS admission in India?",
    answer:
      "Students generally need to complete Class 12 with Physics, Chemistry and Biology or Biotechnology, along with English, and meet the applicable NEET-UG eligibility requirements. Minimum marks, age criteria and other conditions should be checked against the official rules for the relevant admission year."
  },
  {
    category: "MBBS in India",
    question: "Can I get an MBBS seat in a private medical college?",
    answer:
      "Private medical colleges offer MBBS seats through the applicable counselling process. Admission depends on NEET qualification, rank, eligibility, category, seat availability and the counselling rules of the relevant authority."
  },
  {
    category: "MBBS in India",
    question: "What is the difference between government, private and deemed medical colleges?",
    answer:
      "Government colleges are established or managed by government authorities. Private colleges are managed by private institutions, while deemed universities have a separate university status. Their fee structures, admission processes and seat allocation rules can differ considerably."
  },
  {
    category: "MBBS in India",
    question: "Can I get MBBS admission with a low NEET score?",
    answer:
      "Your available options depend on your NEET score, rank, category, domicile eligibility, budget and the current year's seat matrix. A realistic assessment of government, private, deemed and eligible international options can help you plan your next steps."
  },
  {
    category: "MBBS in India",
    question: "What is the difference between MBBS and other medical courses?",
    answer:
      "MBBS is an undergraduate medical qualification for students pursuing a career as a physician. Other healthcare courses include BDS, BAMS, BHMS, BPT, B.Sc Nursing and allied health programmes. Each has different eligibility and career pathways."
  },
  {
    category: "NEET Counselling",
    question: "What is NEET counselling?",
    answer:
      "NEET counselling is the process through which eligible candidates apply for medical seats, fill their college preferences and participate in seat allocation rounds. Candidates must follow the official schedule, eligibility conditions and document requirements."
  },
  {
    category: "NEET Counselling",
    question: "What is the difference between MCC counselling and state counselling?",
    answer:
      "MCC conducts counselling for specified All India Quota and other seats assigned to it. State counselling authorities handle the seats allocated under their respective state processes. Eligible seats, domicile conditions and rules vary, so candidates should check official notifications."
  },
  {
    category: "NEET Counselling",
    question: "How should I fill my college choices during counselling?",
    answer:
      "Prepare a preference list after comparing college recognition and regulatory status, fees, location, hospital exposure, infrastructure, accommodation and your personal priorities. Arrange choices thoughtfully and review the official choice-filling instructions before locking your preferences."
  },
  {
    category: "NEET Counselling",
    question: "Can I participate in multiple counselling rounds?",
    answer:
      "The number of rounds and eligibility to participate depend on the counselling authority and the current year's rules. Some rounds have specific registration, resignation, reporting and security-deposit conditions. Always read the applicable information bulletin before participating."
  },
  {
    category: "NEET Counselling",
    question: "What happens if I do not get a seat in the first round?",
    answer:
      "Depending on the applicable counselling rules, candidates may be eligible for subsequent rounds. Review the official schedule and instructions carefully, including rules for fresh registration, choice filling, seat upgrades, resignation and reporting."
  },
  {
    category: "College Selection",
    question: "How do I choose the right medical college?",
    answer:
      "Look beyond the college name. Compare the total cost, teaching hospital, clinical exposure, faculty, infrastructure, location, hostel facilities, student support and applicable regulatory status. The right choice should suit both your academic goals and family budget."
  },
  {
    category: "College Selection",
    question: "Can MedAmbition help me shortlist colleges based on my NEET rank and budget?",
    answer:
      "Yes. You can share your NEET details, preferred location and approximate budget with MedAmbition. We can help you understand possible options and compare relevant colleges. Final eligibility and seat availability must be confirmed through official counselling information."
  },
  {
    category: "College Selection",
    question: "What should parents check before selecting a medical college?",
    answer:
      "Parents should review the complete fee structure, hospital facilities, clinical exposure, hostel and safety arrangements, location, university status, applicable regulatory permissions and written admission conditions. Compare the overall experience and cost rather than relying only on promotional material."
  },
  {
    category: "College Selection",
    question: "Is the lowest-fee medical college always the best option?",
    answer:
      "Not necessarily. Evaluate the quality of clinical training, hospital facilities, teaching environment, total expenses and applicable regulatory requirements. A transparent comparison helps students and parents make a more informed decision."
  },
  {
    category: "MBBS Abroad",
    question: "Can Indian students study MBBS abroad?",
    answer:
      "Indian students may consider medical programmes in other countries, subject to applicable Indian eligibility requirements and the rules governing foreign medical education. Check the university, course structure, duration, clinical training and licensing requirements before making a decision."
  },
  {
    category: "MBBS Abroad",
    question: "Is NEET required for studying MBBS abroad?",
    answer:
      "Indian students intending to pursue a primary medical qualification abroad should check the current NEET qualification requirements and applicable National Medical Commission regulations. Do not rely only on a university or agent's admission claim."
  },
  {
    category: "MBBS Abroad",
    question: "How do I check whether a foreign medical university is suitable?",
    answer:
      "Check the university's legal recognition in its home country, the medical programme, medium of instruction, clinical training arrangements, course duration and compliance with applicable NMC Foreign Medical Graduate Licentiate regulations. Verify information independently before paying fees."
  },
  {
    category: "MBBS Abroad",
    question: "Which countries can I consider for medical studies?",
    answer:
      "Students commonly explore destinations such as Russia, Georgia, Kazakhstan, Uzbekistan, Kyrgyzstan, Nepal and the Philippines, among others. Each country and university has different admission conditions, fee structures and academic requirements. Compare individual universities rather than choosing a country based only on its name."
  },
  {
    category: "MBBS Abroad",
    question: "What is the duration of MBBS abroad?",
    answer:
      "Course duration varies by country and university. Indian students should verify that the programme duration, internship or clinical training arrangements and other requirements comply with the applicable Indian regulations before enrolling."
  },
  {
    category: "MBBS Abroad",
    question: "Can I practise in India after completing MBBS abroad?",
    answer:
      "Graduates of foreign medical programmes must satisfy the applicable Indian regulatory and licensing requirements. These may include course eligibility, internship and screening or licensing examination requirements, as applicable. Verify the latest NMC rules before selecting a programme."
  },
  {
    category: "Fees & Documents",
    question: "What is the total cost of studying MBBS abroad?",
    answer:
      "The total cost varies by university and country. Consider tuition fees, accommodation, food, insurance, visa expenses, travel, local transport, examination fees and other living expenses. Ask for a written, itemised cost estimate before making a payment."
  },
  {
    category: "Fees & Documents",
    question: "What documents are usually required for medical admission?",
    answer:
      "Commonly requested documents may include Class 10 and 12 marksheets, NEET scorecard, identity proof, passport-size photographs, transfer or migration certificate and other documents specified by the authority or university. International admissions may require a passport and additional documents."
  },
  {
    category: "Fees & Documents",
    question: "Should I pay an admission amount before verifying the university?",
    answer:
      "Do not rush into payment. Verify the institution, course, admission offer, fee structure, refund policy and official payment account. Obtain written documentation and independently confirm important claims before transferring money."
  },
  {
    category: "Fees & Documents",
    question: "Are scholarships or education loans available?",
    answer:
      "Availability depends on the institution, country, course, lender and student's eligibility. Ask the university and financial institution directly for current scholarship or loan conditions. Do not assume that a scholarship or loan is guaranteed."
  },
  {
    category: "Fees & Documents",
    question: "Are hostel and living expenses included in the tuition fee?",
    answer:
      "Not always. Accommodation, food, insurance, utilities, travel and other living costs may be charged separately. Request an itemised written estimate from the institution before making your decision."
  }
];

function FaqSection() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [activeFaq, setActiveFaq] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [searchSubmitted, setSearchSubmitted] = useState(false);

  const resultsRef = useRef(null);

  const filteredFaqs = useMemo(() => {
    return faqData.filter((faq) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        faq.category === activeCategory;

      const search = appliedSearch.toLowerCase();

      const matchesSearch =
        !search ||
        faq.question.toLowerCase().includes(search) ||
        faq.answer.toLowerCase().includes(search) ||
        faq.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, appliedSearch]);

  useEffect(() => {
    if (searchSubmitted) {
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
      setSearchSubmitted(false);
    }
  }, [searchSubmitted]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setAppliedSearch("");
    setSearchTerm("");
    setActiveFaq(0);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    setActiveCategory("All Questions");
    setAppliedSearch(searchTerm.trim());
    setActiveFaq(0);
    setSearchSubmitted(true);
  };

  const handlePopularSearch = (term) => {
    setSearchTerm(term);
    setActiveCategory("All Questions");
    setAppliedSearch(term);
    setActiveFaq(0);
    setSearchSubmitted(true);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setAppliedSearch("");
    setActiveCategory("All Questions");
    setActiveFaq(0);
  };

  const whatsappLink =
    "https://wa.me/917019859498?text=Hello%20MedAmbition%2C%20I%20need%20guidance%20regarding%20medical%20admission.";

  return (
    <main className="ma-faq-page">

      {/* HERO SECTION */}
      <section className="ma-faq-hero">
        <div className="ma-faq-hero-pattern"></div>

        <div className="ma-faq-container ma-faq-hero-content">
          <div className="ma-faq-hero-grid">

            {/* LEFT HERO */}
            <div className="ma-faq-hero-left">

              <div className="ma-faq-eyebrow">
                <FaQuestionCircle />
                STUDENT & PARENT RESOURCE CENTRE
              </div>

              <h1>
                Your Questions.
                <br />
                <span>Clearer Answers.</span>
              </h1>

              <p>
                Making medical admissions easier to understand.
                Explore practical guidance on NEET counselling,
                MBBS in India, medical education abroad and
                choosing the right college.
              </p>

              <form
                className="ma-faq-search"
                onSubmit={handleSearchSubmit}
              >
                <FaSearch />

                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search NEET, MBBS abroad, fees, colleges..."
                  aria-label="Search frequently asked questions"
                />

                <button type="submit">Search</button>
              </form>

              <div className="ma-faq-search-suggestions">
                <span>Popular searches:</span>

                {[
                  "NEET counselling",
                  "MBBS abroad",
                  "College fees"
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handlePopularSearch(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="ma-faq-hero-note">
                <FaUserGraduate />
                Helping students and parents make informed admission decisions
              </div>
            </div>

            {/* RIGHT HERO */}
            <div className="ma-faq-hero-right">

              <div className="ma-faq-journey-card">

                <div className="ma-faq-journey-top">
                  <div>
                    <span>YOUR FUTURE STARTS HERE</span>
                    <h3>Your Medical Admission Journey</h3>
                  </div>

                  <div className="ma-faq-journey-icon">
                    <FaGraduationCap />
                  </div>
                </div>

                <div className="ma-faq-journey-steps">

                  <div className="ma-faq-journey-step">
                    <div className="ma-faq-step-number">01</div>
                    <div>
                      <h4>Understand Your Options</h4>
                      <p>
                        Explore medical education pathways in India and abroad.
                      </p>
                    </div>
                    <FaArrowRight />
                  </div>

                  <div className="ma-faq-journey-step">
                    <div className="ma-faq-step-number">02</div>
                    <div>
                      <h4>Explore & Compare Colleges</h4>
                      <p>
                        Review eligibility, location, fees and college details.
                      </p>
                    </div>
                    <FaArrowRight />
                  </div>

                  <div className="ma-faq-journey-step">
                    <div className="ma-faq-step-number">03</div>
                    <div>
                      <h4>Plan Your Admission</h4>
                      <p>
                        Understand counselling stages and required documents.
                      </p>
                    </div>
                    <FaArrowRight />
                  </div>

                  <div className="ma-faq-journey-step">
                    <div className="ma-faq-step-number">04</div>
                    <div>
                      <h4>Make an Informed Decision</h4>
                      <p>
                        Evaluate your options before taking the next step.
                      </p>
                    </div>
                    <FaArrowRight />
                  </div>

                </div>

                <div className="ma-faq-journey-footer">
                  <FaClipboardCheck />
                  <span>Knowledge. Clarity. Informed Choices.</span>
                </div>

              </div>

              <div className="ma-faq-floating-note">
                <div className="ma-faq-floating-icon">
                  <FaComments />
                </div>
                <div>
                  <strong>Have a question?</strong>
                  <span>We're here to help you explore your options.</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="ma-faq-hero-decoration ma-faq-decoration-one"></div>
        <div className="ma-faq-hero-decoration ma-faq-decoration-two"></div>
      </section>

      {/* QUICK INFORMATION CARDS */}
      <section className="ma-faq-highlights">
        <div className="ma-faq-container ma-faq-highlight-grid">

          <div className="ma-faq-highlight-card">
            <div className="ma-faq-highlight-icon blue">
              <FaGraduationCap />
            </div>
            <div>
              <h3>MBBS in India</h3>
              <p>Understand admission pathways and eligibility.</p>
            </div>
          </div>

          <div className="ma-faq-highlight-card">
            <div className="ma-faq-highlight-icon purple">
              <FaGlobeAsia />
            </div>
            <div>
              <h3>MBBS Abroad</h3>
              <p>Explore international medical education options.</p>
            </div>
          </div>

          <div className="ma-faq-highlight-card">
            <div className="ma-faq-highlight-icon green">
              <FaUniversity />
            </div>
            <div>
              <h3>College Selection</h3>
              <p>Compare important factors before deciding.</p>
            </div>
          </div>

          <div className="ma-faq-highlight-card">
            <div className="ma-faq-highlight-icon orange">
              <FaClipboardCheck />
            </div>
            <div>
              <h3>Admission Process</h3>
              <p>Get familiar with counselling and documents.</p>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="ma-faq-main">
        <div className="ma-faq-container">

          <div className="ma-faq-section-heading">
            <span className="ma-faq-section-label">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2>Find the answers you're looking for</h2>
            <p>
              Browse the topics below or search for a specific admission-related question.
            </p>
          </div>

          <div className="ma-faq-layout">

            {/* LEFT SIDEBAR */}
            <aside className="ma-faq-sidebar">

              <div className="ma-faq-sidebar-heading">
                <FaBookOpen />
                <h3>Browse Topics</h3>
              </div>

              <div className="ma-faq-category-list">
                {categories.map((category) => {
                  const count =
                    category === "All Questions"
                      ? faqData.length
                      : faqData.filter(
                          (faq) => faq.category === category
                        ).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      className={`ma-faq-category ${
                        activeCategory === category ? "active" : ""
                      }`}
                      onClick={() => handleCategoryChange(category)}
                      aria-pressed={activeCategory === category}
                    >
                      <span>{category}</span>
                      <span className="ma-faq-category-count">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="ma-faq-sidebar-help">
                <div className="ma-faq-help-icon">
                  <FaComments />
                </div>

                <h3>Still have questions?</h3>

                <p>
                  Talk to our team about your medical admission options.
                </p>

                <a href="/contact" className="ma-faq-help-link">
                  Contact Us <FaArrowRight />
                </a>
              </div>
            </aside>

            {/* RIGHT FAQ LIST */}
            <div
              className="ma-faq-list-area"
              ref={resultsRef}
            >

              <div className="ma-faq-list-top">
                <div>
                  <span className="ma-faq-list-kicker">
                    {appliedSearch
                      ? "SEARCH RESULTS"
                      : "YOUR QUESTIONS, ANSWERED"}
                  </span>

                  <h3>
                    {appliedSearch
                      ? `Results for "${appliedSearch}"`
                      : activeCategory}
                  </h3>
                </div>

                <span className="ma-faq-total">
                  {filteredFaqs.length} Questions
                </span>
              </div>

              {filteredFaqs.length > 0 ? (

                <div className="ma-faq-accordion">

                  {filteredFaqs.map((faq, index) => {
                    const isOpen = activeFaq === index;

                    return (
                      <article
                        className={`ma-faq-item ${isOpen ? "open" : ""}`}
                        key={`${faq.category}-${faq.question}`}
                      >

                        <button
                          type="button"
                          className="ma-faq-question"
                          onClick={() =>
                            setActiveFaq(isOpen ? -1 : index)
                          }
                          aria-expanded={isOpen}
                        >
                          <span className="ma-faq-question-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="ma-faq-question-text">
                            {faq.question}
                          </span>

                          <span className="ma-faq-chevron">
                            <FaChevronDown />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="ma-faq-answer">
                            <p>{faq.answer}</p>
                          </div>
                        )}

                      </article>
                    );
                  })}

                </div>

              ) : (

                <div className="ma-faq-empty">
                  <FaSearch />
                  <h3>No matching questions found</h3>
                  <p>
                    Try another keyword, such as NEET, college,
                    eligibility or fees.
                  </p>

                  <button
                    type="button"
                    onClick={clearSearch}
                  >
                    Clear Search
                  </button>
                </div>

              )}

            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL RESOURCES */}
      <section className="ma-faq-resources">
        <div className="ma-faq-container">

          <div className="ma-faq-resource-heading">
            <div>
              <span className="ma-faq-section-label">
                IMPORTANT RESOURCES
              </span>

              <h2>Always refer to official updates</h2>

              <p>
                Admission schedules, eligibility and regulations can change.
                Check the relevant official websites for the latest information.
              </p>
            </div>
          </div>

          <div className="ma-faq-resource-grid">

            <a
              href="https://neet.nta.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="ma-faq-resource-card"
            >
              <div className="ma-faq-resource-icon">
                <FaGraduationCap />
              </div>

              <div>
                <h3>NEET Official Website</h3>
                <p>Examination notices and candidate information</p>
                <span>Visit Website <FaExternalLinkAlt /></span>
              </div>
            </a>

            <a
              href="https://mcc.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="ma-faq-resource-card"
            >
              <div className="ma-faq-resource-icon">
                <FaUniversity />
              </div>

              <div>
                <h3>MCC Counselling</h3>
                <p>Official counselling information and updates</p>
                <span>Visit Website <FaExternalLinkAlt /></span>
              </div>
            </a>

            <a
              href="https://www.nmc.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="ma-faq-resource-card"
            >
              <div className="ma-faq-resource-icon">
                <FaBookOpen />
              </div>

              <div>
                <h3>National Medical Commission</h3>
                <p>Medical education regulations and notifications</p>
                <span>Visit Website <FaExternalLinkAlt /></span>
              </div>
            </a>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="ma-faq-cta">
        <div className="ma-faq-container ma-faq-cta-inner">

          <div className="ma-faq-cta-icon">
            <FaUserGraduate />
          </div>

          <div className="ma-faq-cta-copy">
            <span>LET'S TALK ABOUT YOUR NEXT STEP</span>

            <h2>
              Need help understanding your admission options?
            </h2>

            <p>
              Share your questions with MedAmbition. Let's explore the options
              that may suit your academic goals.
            </p>
          </div>

          <div className="ma-faq-cta-actions">

            <a href="/contact" className="ma-faq-cta-primary">
              Enquire Now <FaArrowRight />
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ma-faq-cta-whatsapp"
            >
              <FaWhatsapp /> WhatsApp Us
            </a>

          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="ma-faq-disclaimer">
        <div className="ma-faq-container">
          <strong>Important note:</strong> The information on this page is
          intended as general guidance. Admission eligibility, counselling
          procedures, fees and regulatory requirements are subject to official
          notifications and may change. Always verify the latest rules with
          the relevant authorities and institutions.
        </div>
      </div>

    </main>
  );
}

export default FaqSection;
