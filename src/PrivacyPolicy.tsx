import React, { useEffect, useState } from "react";
import "./PrivacyPolicy.css";

/**
 * SR Construction Privacy Policy
 * Reverted to Reference-Style UI (Clean Document Layout)
 */
const PrivacyPolicy: React.FC = () => {
  const [activeSection, setActiveSection] = useState("intro");

  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "personal-data", title: "Data Collection" },
    { id: "meta-integrations", title: "Meta Integrations" },
    { id: "data-deletion", title: "Data Deletion" },
    { id: "data-usage", title: "How We Use Data" },
    { id: "security-measures", title: "Security & Access" },
    { id: "disclosure-policy", title: "Disclosure" },
    { id: "third-party-links", title: "Third-Party Links" },
    { id: "policy-updates", title: "Policy Changes" },
    { id: "contact-information", title: "Contact Us" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const IconWrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="pp-icon-container">{children}</div>
  );

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="pp-page-wrapper">
      {/* Mobile Header */}
      <div className="pp-mobile-header">
        <div className="pp-mobile-logo">SR Construction</div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            background: "none",
            border: "none",
            color: "var(--pp-accent)",
            fontWeight: "bold",
          }}
        >
          Menu
        </button>
      </div>

      {/* Desktop Sidebar Navigation */}
      <aside className="pp-sidebar">
        <div className="pp-sidebar-title">Privacy Menu</div>
        <ul className="pp-nav">
          {sections.map((section) => (
            <button
              key={section.id}
              className={`pp-nav-link ${
                activeSection === section.id ? "active" : ""
              }`}
              style={{
                width: "100%",
                textAlign: "left",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "block",
              }}
              onClick={() => {
                document.getElementById(section.id)?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              {section.title}
            </button>
          ))}
        </ul>

        <div className="pp-assistance-card">
          <div className="pp-assistance-title">Need Assistance?</div>
          <a
            href="mailto:srconstructiondeveloper01@gmail.com"
            className="pp-assistance-link"
          >
            srconstructiondeveloper01.com
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="pp-main-content">
        <header className="pp-header">
          <h1>Privacy Policy</h1>
          <p className="pp-last-updated">
            Effective Date: {formattedDate} | Updated: Today
          </p>
        </header>

        {/* 1. Introduction */}
        <section id="introduction" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </IconWrapper>
            Introduction
          </h2>
          <div className="pp-text-block">
            <p>
              Welcome, and thank you for your interest in SR Construction. (“SR
              Construction,” “we,” or “us”) and our construction management
              ecosystem. We are committed to protecting your privacy and
              ensuring the security of your data.
            </p>
            <p>
              This Policy describes how SR Construction may collect, use,
              process, disclose, and safeguard information we obtain through our
              Service and in connection with our customer, partner, and vendor
              relationships. By using the Service, you signify your agreement to
              the terms of this Privacy Policy.
            </p>
          </div>
        </section>

        {/* 2. Data Collection */}
        <section id="personal-data" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </IconWrapper>
            Types of Data We Collect
          </h2>
          <div className="pp-text-block">
            <p>
              We may collect the following personal and sensitive data from you:
            </p>
            <ul className="pp-list">
              <li>Name and job title</li>
              <li>
                Professional address and contact information (email, phone)
              </li>
              <li>Account credentials (passwords)</li>
              <li>Date of Birth and Gender (for identity verification)</li>
              <li>Employee details (Name, Phone number, Job Title)</li>
              <li>
                Financial information (bank account or payment instrument
                details)
              </li>
              <li>Internet Protocol (IP) address</li>
              <li>Identification code of your communication device</li>
              <li>Site data, including project photos and location logs</li>
            </ul>
          </div>
        </section>

        {/* 3. Meta Integration */}
        <section id="meta-integrations" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </IconWrapper>
            Facebook & Instagram (Meta) Integration
          </h2>
          <div className="pp-text-block">
            <p>
              When you connect your Facebook or Instagram account to SR
              Construction, we may collect and process information made
              available through Meta’s APIs. This includes:
            </p>
            <ul className="pp-list">
              <li>Profile information (name, email, account ID)</li>
              <li>Connected Pages or Business Accounts</li>
              <li>Messages and conversations for CRM purposes</li>
              <li>Analytics data (campaign performance and engagement)</li>
            </ul>
            <p>
              We use this information solely to provide construction CRM
              features, such as managing inquiries and campaign tracking. We do
              not sell or share Meta-derived data with third parties.
            </p>
          </div>
        </section>

        {/* 4. Data Deletion */}
        <section id="data-deletion" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </IconWrapper>
            Data Deletion Instructions
          </h2>
          <div className="pp-text-block">
            <p>
              If you wish to delete your data, you have the following options:
            </p>
            <div className="pp-meta-box">
              <h3>Option 1: In-App Deletion</h3>
              <p>
                Go to your SR Construction account settings and disconnect your
                social accounts. This will trigger the deletion queue for
                related data.
              </p>
              <h3>Option 2: Email Request</h3>
              <p>
                Send an email to{" "}
                <strong>srconstructiondeveloper01@gmail.com</strong> with the
                subject "Data Deletion Request". Include your account details
                and we will process the request within 7 business days.
              </p>
            </div>
          </div>
        </section>

        {/* 5. How We Use Data */}
        <section id="data-usage" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </IconWrapper>
            How We Use Your Information
          </h2>
          <div className="pp-text-block">
            <p>We use the information obtained from you to:</p>
            <ul className="pp-list">
              <li>Process your requests and inquiries</li>
              <li>Support products or services you have obtained</li>
              <li>Internal record keeping and product improvement</li>
              <li>
                Conduct data analysis to improve site safety and efficiency
              </li>
              <li>
                Protect the integrity of our platform and investigate suspected
                fraud
              </li>
              <li>Implement information security practices and forensics</li>
            </ul>
          </div>
        </section>

        {/* 6. Security */}
        <section id="security-measures" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </IconWrapper>
            Security & Access
          </h2>
          <div className="pp-text-block">
            <p>
              SR Construction endeavors to take all reasonable steps to ensure
              the security, integrity, and privacy of your personal data. If you
              discover that held information is incorrect, please contact us for
              immediate correction.
            </p>
          </div>
        </section>

        {/* 7. Disclosure */}
        <section id="disclosure-policy" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </IconWrapper>
            Disclosure
          </h2>
          <div className="pp-text-block">
            <p>
              We will not sell, rent, trade, or publish your personal data,
              except where you have consented, where disclosure is necessary to
              achieve the purpose for which it was submitted, or as required by
              law.
            </p>
          </div>
        </section>

        {/* 8. Links */}
        <section id="third-party-links" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </IconWrapper>
            Third-Party Links
          </h2>
          <div className="pp-text-block">
            <p>
              Our Service may contain links to third-party sites. We cannot
              accept responsibility for the conduct of these companies. We
              advise you to examine their individual privacy policies before
              disclosing information.
            </p>
          </div>
        </section>

        {/* 9. Changes */}
        <section id="policy-updates" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M1 4v6h6" />
                <path d="M23 20v-6h-6" />
                <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
              </svg>
            </IconWrapper>
            Policy Changes
          </h2>
          <div className="pp-text-block">
            <p>
              We may update our Privacy Policy from time to time. We will notify
              you of any changes by posting the new Policy on this page and
              updating the "Effective Date" at the top.
            </p>
          </div>
        </section>

        {/* 10. Contact */}
        <section id="contact-information" className="pp-section">
          <h2 className="pp-section-title">
            <IconWrapper>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </IconWrapper>
            Contact Us
          </h2>
          <div className="pp-text-block">
            <p>
              If you have any questions about this Privacy Policy or our data
              practices, please contact us at{" "}
              <strong>srconstructiondeveloper01@gmail.com</strong> or through
              our regional office channels.
            </p>
          </div>
        </section>

        {/* Mobile Assistance Box */}
        <div className="pp-mobile-assistance">
          <div className="pp-assistance-card">
            <div className="pp-assistance-title">Need Assistance?</div>
            <a
              href="mailto:srconstructiondeveloper01@gmail.com"
              className="pp-assistance-link"
            >
              srconstructiondeveloper01.com
            </a>
          </div>
        </div>

        <footer className="pp-footer">
          <p>
            &copy; {today.getFullYear()} SR Construction Co. All rights
            reserved.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
