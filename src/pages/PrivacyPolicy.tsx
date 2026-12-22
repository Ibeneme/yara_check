import LegalPage from "@/components/layout/LegalPage";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "how-we-use-your-information", title: "How We Use Your Information" },
  { id: "information-sharing", title: "Information Sharing" },
  { id: "data-security", title: "Data Security" },
  { id: "your-rights", title: "Your Rights" },
  { id: "cookies-and-tracking", title: "Cookies and Tracking" },
  { id: "international-transfers", title: "International Transfers" },
  { id: "changes-to-this-policy", title: "Changes to This Policy" },
  { id: "contact-us", title: "Contact Us" },
];

const PrivacyPolicy = () => (
    <LegalPage title="Privacy Policy" sections={sections}>
        <section id="introduction">
          <h2>Introduction</h2>
          <p>
            Welcome to YaraCheck. We are committed to protecting your
            privacy and ensuring the security of your personal
            information. This Privacy Policy explains how we collect,
            use, disclose, and safeguard your information when you use
            our services.
          </p>
        </section>

        <section id="information-we-collect">
          <h2>Information We Collect</h2>
          <div>
            <h3>Personal Information</h3>
            <ul>
              <li>
                Name and contact information (email, phone number,
                address)
              </li>
              <li>
                Payment information processed through Stripe, Paystack,
                and Flutterwave
              </li>
              <li>
                Account credentials and authentication data via Supabase
              </li>
              <li>
                Report details including descriptions, locations,
                photos, and tracking codes
              </li>
              <li>Device information for device recovery reports</li>
              <li>Vehicle information for vehicle recovery services</li>
              <li>Pet information for pet recovery services</li>
              <li>
                Personal identification details for missing person
                reports
              </li>
              <li>
                Account security information for compromise reports
              </li>
            </ul>

            <h3>Technical Information</h3>
            <ul>
              <li>
                IP address and geolocation data for dynamic pricing
              </li>
              <li>
                Device type, browser information, and operating system
              </li>
              <li>Language preferences for multi-language support</li>
              <li>Session data and user interaction patterns</li>
              <li>Search queries and verification requests</li>
              <li>Chat messages and support communications</li>
            </ul>
          </div>
        </section>

        <section id="how-we-use-your-information">
          <h2>How We Use Your Information</h2>
          <ul>
            <li>
              Process reports for devices, vehicles, persons, pets,
              households, accounts, and reputation
            </li>
            <li>
              Generate unique tracking codes for report verification and
              follow-up
            </li>
            <li>
              Facilitate real-time chat support and communication
              between parties
            </li>
            <li>
              Process payments through multiple secure processors based
              on location
            </li>
            <li>
              Implement dynamic pricing based on geographic location and
              report type
            </li>
            <li>
              Provide multi-language support and automatic language
              detection
            </li>
            <li>
              Generate analytics and insights for administrative users
            </li>
            <li>
              Manage anonymous tip submissions while maintaining
              anonymity
            </li>
            <li>Provide photo search and verification services</li>
            <li>Send notifications and updates about report status</li>
            <li>
              Comply with legal obligations and assist law enforcement
              when required
            </li>
            <li>
              Improve our services through usage analytics and user
              feedback
            </li>
          </ul>
        </section>

        <section id="information-sharing">
          <h2>Information Sharing</h2>
          <p>
            We may share your information in the following
            circumstances:
          </p>
          <ul>
            <li>
              With law enforcement agencies when required by law or to
              assist in investigations
            </li>
            <li>
              With payment processors (Stripe, Paystack, Flutterwave)
              for transaction processing
            </li>
            <li>
              With Supabase for authentication, database management, and
              hosting services
            </li>
            <li>
              With authorized administrators for report management and
              analytics
            </li>
            <li>
              With relevant parties when facilitating item recovery or
              person finding
            </li>
            <li>With your explicit consent for specific purposes</li>
            <li>In emergency situations to protect life and safety</li>
            <li>
              With social media platforms when you choose to share
              content
            </li>
            <li>In connection with a business transfer or merger</li>
          </ul>
        </section>

        <section id="data-security">
          <h2>Data Security</h2>
          <p>
            We implement appropriate technical and organizational
            measures to protect your personal information against
            unauthorized access, alteration, disclosure, or destruction.
            This includes encryption, secure servers, and regular
            security audits.
          </p>
        </section>

        <section id="your-rights">
          <h2>Your Rights</h2>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>
              Request deletion of your data (subject to legal
              requirements)
            </li>
            <li>Opt-out of non-essential communications</li>
            <li>Data portability where applicable</li>
          </ul>
        </section>

        <section id="cookies-and-tracking">
          <h2>Cookies and Tracking</h2>
          <p>
            We use cookies and similar technologies to enhance your
            experience, analyze usage patterns, and provide personalized
            content. You can control cookie settings through your
            browser preferences.
          </p>
        </section>

        <section id="international-transfers">
          <h2>International Transfers</h2>
          <p>
            Your information may be transferred to and processed in
            countries other than your country of residence. We ensure
            appropriate safeguards are in place for such transfers.
          </p>
        </section>

        <section id="changes-to-this-policy">
          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes
            will be posted on this page with an updated effective date.
            We encourage you to review this policy periodically.
          </p>
        </section>

        <section id="contact-us">
          <h2>Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data
            practices, please contact us at:
          </p>
          <div>
            <p>Email: info@yaracheck.com</p>
            <p>Phone: +447405672016 (WhatsApp)</p>
            <p>
              Address: Stoke Park Mews, St Michaels Road, Coventry CV2
              4NU
            </p>
          </div>
        </section>
    </LegalPage>
);

export default PrivacyPolicy;
