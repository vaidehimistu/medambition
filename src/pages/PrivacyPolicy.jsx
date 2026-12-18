
import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  const sections = [
    {
      id: "introduction",
      title: "1. Introduction",
      content: (
        <p>
          Welcome to <strong>MedAmbition Overseas Education</strong>.
          We provide overseas education counselling, university selection
          guidance and admission assistance to students and parents in India
          and internationally.
          This Privacy Policy explains how we collect, use, store, share and
          protect your personal information when you visit our website or
          interact with our services.
        </p>
      ),
    },
    {
      id: "information",
      title: "2. Information We Collect",
      content: (
        <>
          <p>Depending on the services you request, we may collect:</p>
          <ul>
            <li>Full name and contact details.</li>
            <li>Mobile number and WhatsApp number.</li>
            <li>Email address.</li>
            <li>Country, state and city of residence.</li>
            <li>Course and university preferences.</li>
            <li>Educational qualifications and academic records.</li>
            <li>Admission application information.</li>
            <li>Passport and identity details when required for admission.</li>
            <li>Information submitted through enquiry forms and counselling.</li>
            <li>Technical information such as IP address, browser and device data.</li>
          </ul>
          <p>
            We aim to collect only information reasonably necessary for
            providing the requested services.
          </p>
        </>
      ),
    },
    {
      id: "usage",
      title: "3. How We Use Your Information",
      content: (
        <>
          <p>We may use your information to:</p>
          <ul>
            <li>Respond to student and parent enquiries.</li>
            <li>Provide overseas education counselling.</li>
            <li>Assist with course and university selection.</li>
            <li>Explain admission requirements and eligibility.</li>
            <li>Support application and documentation processes.</li>
            <li>Provide visa and pre-departure guidance.</li>
            <li>Contact you through authorised communication channels.</li>
            <li>Manage counselling appointments and follow-ups.</li>
            <li>Improve our website and services.</li>
            <li>Meet applicable legal obligations.</li>
          </ul>
        </>
      ),
    },
    {
      id: "legal",
      title: "4. India and International Privacy Laws",
      content: (
        <p>
          We aim to handle personal information in accordance with applicable
          data protection laws. Depending on the individual and location,
          these may include India's Digital Personal Data Protection Act,
          2023 and applicable rules, the European Union General Data
          Protection Regulation (GDPR), the UK GDPR and Data Protection Act
          2018, and other applicable privacy laws. The specific rights and
          obligations depend on the applicable law and the circumstances
          of processing.
        </p>
      ),
    },
    {
      id: "advertising",
      title: "5. Facebook and Instagram Advertisements",
      content: (
        <p>
          MedAmbition may advertise through Facebook, Instagram and other
          digital platforms. When you voluntarily submit your details through
          a Meta Instant Form or our website enquiry form, we may receive
          those details to respond to your enquiry. Viewing or clicking an
          advertisement does not automatically give us your mobile number.
          Advertising platforms may independently process information under
          their own privacy policies.
        </p>
      ),
    },
    {
      id: "sharing",
      title: "6. Sharing of Personal Information",
      content: (
        <>
          <p>We do not sell your personal information. Where necessary, we may share relevant information with:</p>
          <ul>
            <li>Foreign universities and educational institutions.</li>
            <li>Authorised university representatives.</li>
            <li>Admission processing partners.</li>
            <li>Visa and documentation service providers.</li>
            <li>Website hosting and technical service providers.</li>
            <li>Communication and CRM providers.</li>
            <li>Government authorities where legally required.</li>
          </ul>
          <p>
            We aim to share only the information necessary for the
            relevant purpose and apply appropriate safeguards.
          </p>
        </>
      ),
    },
    {
      id: "international",
      title: "7. International Data Transfers",
      content: (
        <p>
          As we provide overseas education services, information may need
          to be shared with universities or authorised partners in other
          countries when required for an admission process. This may include
          destinations such as Bangladesh, Russia, Georgia, Kazakhstan,
          Uzbekistan, Kyrgyzstan, Italy and other countries. We will take
          steps to comply with applicable data transfer requirements and
          use appropriate safeguards where required.
        </p>
      ),
    },
    {
      id: "security",
      title: "8. Data Security",
      content: (
        <p>
          We take reasonable technical and organisational measures to
          protect personal information against unauthorised access,
          alteration, disclosure, loss or misuse. Access should be limited
          to authorised personnel and service providers who need the
          information for legitimate purposes. However, no electronic
          transmission or storage system can be guaranteed to be completely
          secure.
        </p>
      ),
    },
    {
      id: "retention",
      title: "9. Data Retention",
      content: (
        <p>
          We retain personal information only for as long as reasonably
          necessary for the purposes for which it was collected, to provide
          requested services, process admissions, meet legal requirements
          and resolve disputes. When information is no longer required,
          we take appropriate steps to delete or securely dispose of it,
          subject to applicable retention requirements.
        </p>
      ),
    },
    {
      id: "cookies",
      title: "10. Cookies and Website Analytics",
      content: (
        <p>
          Our website may use cookies and similar technologies to improve
          functionality, understand website traffic, analyse visitor
          behaviour and measure advertising performance. Where required,
          we will provide appropriate information and consent controls.
          Visitors may also manage cookies through their browser settings.
          Third-party analytics and advertising providers may have their
          own privacy policies.
        </p>
      ),
    },
    {
      id: "rights",
      title: "11. Your Privacy Rights",
      content: (
        <>
          <p>Depending on applicable law and your location, you may be entitled to:</p>
          <ul>
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion where legally permitted.</li>
            <li>Withdraw consent where processing is based on consent.</li>
            <li>Object to certain processing activities.</li>
            <li>Raise a privacy complaint with us or an appropriate authority.</li>
          </ul>
          <p>
            You can contact us using the details provided below to exercise
            applicable rights.
          </p>
        </>
      ),
    },
    {
      id: "children",
      title: "12. Children's Privacy",
      content: (
        <p>
          Our education services may be relevant to students below 18 years
          of age. Where we collect children's personal information, we will
          follow applicable legal requirements concerning parental or lawful
          guardian consent and children's data protection. Parents and
          guardians may contact us regarding a child's personal information.
        </p>
      ),
    },
    {
      id: "third-party",
      title: "13. Third-Party Websites",
      content: (
        <p>
          Our website may contain links to university websites, government
          admission portals and social media platforms. MedAmbition is not
          responsible for the privacy practices of external websites.
          We encourage visitors to review their respective privacy policies.
        </p>
      ),
    },
    {
      id: "changes",
      title: "14. Changes to This Privacy Policy",
      content: (
        <p>
          We may update this Privacy Policy to reflect changes in our
          services, technology or applicable laws. Updated versions will
          be published on this page with a revised effective date.
        </p>
      ),
    },
  ];

  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="privacy-hero-content">
          <span className="privacy-eyebrow">MEDAMBITION OVERSEAS EDUCATION</span>
          <h1>Privacy Policy</h1>
          <p>
            Your privacy matters to us. Learn how we protect and manage
            your personal information in India and internationally.
          </p>
          <div className="privacy-date">
            Effective Date: 16 December 2026
          </div>
        </div>
      </section>

      <div className="privacy-container">
        <aside className="privacy-sidebar">
          <h3>On this page</h3>
          <nav aria-label="Privacy policy sections">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
            <a href="#contact">15. Contact Us</a>
          </nav>
        </aside>

        <article className="privacy-content">
          <div className="privacy-intro">
            <h2>Your Trust, Our Responsibility</h2>
            <p>
              This policy applies to visitors, students, parents and other
              individuals who interact with MedAmbition, whether located
              in India or overseas.
            </p>
          </div>

          {sections.map((section) => (
            <section
              className="privacy-section"
              id={section.id}
              key={section.id}
            >
              <h2>{section.title}</h2>
              {section.content}
            </section>
          ))}

          <section className="privacy-section" id="contact">
            <h2>15. Contact Us</h2>
            <p>
              For privacy-related questions, requests, corrections or
              complaints, please contact MedAmbition Overseas Education.
            </p>
            <div className="privacy-contact-card">
              <h3>MedAmbition Overseas Education</h3>
              <p>
                <strong>Website:</strong>{" "}
                <a href="https://www.medambition.com/">
                  www.medambition.com
                </a>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@medambition.com">
                  info@medambition.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong> 9742809502
              </p>
              <p>
                <strong>Address:</strong> Bengaluru, Karnataka, India
              </p>
            </div>
          </section>

          <div className="privacy-footer-note">
            <strong>MedAmbition Overseas Education</strong>
            <span>Your Future, Our Guidance.</span>
          </div>
        </article>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
