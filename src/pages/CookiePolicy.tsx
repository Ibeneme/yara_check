import LegalPage from "@/components/layout/LegalPage";

const sections = [
  { id: "what-are-cookies", title: "What Are Cookies" },
  { id: "how-we-use-cookies", title: "How We Use Cookies" },
  { id: "types-of-cookies-we-use", title: "Types of Cookies We Use" },
  { id: "third-party-cookies", title: "Third-Party Cookies" },
  { id: "cookie-duration", title: "Cookie Duration" },
  { id: "managing-cookies", title: "Managing Cookies" },
  { id: "impact-of-disabling-cookies", title: "Impact of Disabling Cookies" },
  { id: "updates-to-this-policy", title: "Updates to This Policy" },
  { id: "contact-us", title: "Contact Us" },
];

const CookiePolicy = () => (
    <LegalPage title="Cookie Policy" sections={sections}>
        <section id="what-are-cookies">
          <h2>What Are Cookies</h2>
          <p>
            Cookies are small text files that are placed on your
            computer or mobile device when you visit a website. They are
            widely used to make websites work more efficiently and
            provide information to the website owners.
          </p>
        </section>

        <section id="how-we-use-cookies">
          <h2>How We Use Cookies</h2>
          <p>
            YaraCheck uses cookies to enhance your experience on our
            platform. We use cookies for the following purposes:
          </p>
          <ul>
            <li>To remember your login status and preferences</li>
            <li>To analyze website traffic and user behavior</li>
            <li>To improve our services and user experience</li>
            <li>To provide personalized content and recommendations</li>
            <li>To ensure the security of our platform</li>
          </ul>
        </section>

        <section id="types-of-cookies-we-use">
          <h2>Types of Cookies We Use</h2>
          <div>
            <div>
              <h3>Essential Cookies</h3>
              <p>
                These cookies are necessary for the website to function
                properly. They enable basic features like page
                navigation, access to secure areas, and authentication.
              </p>
            </div>

            <div>
              <h3>Analytics Cookies</h3>
              <p>
                These cookies help us understand how visitors interact
                with our website by collecting and reporting information
                anonymously. This helps us improve our services.
              </p>
            </div>

            <div>
              <h3>Functional Cookies</h3>
              <p>
                These cookies enable enhanced functionality and
                personalization, such as remembering your preferences
                and settings.
              </p>
            </div>

            <div>
              <h3>Performance Cookies</h3>
              <p>
                These cookies collect information about how you use our
                website, such as which pages you visit most often, to
                help us optimize performance.
              </p>
            </div>
          </div>
        </section>

        <section id="third-party-cookies">
          <h2>Third-Party Cookies</h2>
          <p>
            We may also use third-party services that set cookies on
            your device. These include:
          </p>
          <ul>
            <li>
              Payment processors (Stripe, Paystack, Flutterwave) for
              secure payment processing
            </li>
            <li>
              Authentication services (Supabase) for user login and
              security
            </li>
            <li>
              Analytics services to understand user behavior and improve
              our platform
            </li>
            <li>
              Social media platforms (Facebook, Twitter, YouTube) for
              content sharing
            </li>
            <li>
              Content delivery networks for improved performance and
              global access
            </li>
            <li>
              Language detection services for automatic localization
            </li>
          </ul>
        </section>

        <section id="cookie-duration">
          <h2>Cookie Duration</h2>
          <div>
            <h3>Session Cookies</h3>
            <p>
              These cookies are temporary and are deleted when you close
              your browser. They are used to maintain your session while
              you browse our website.
            </p>

            <h3>Persistent Cookies</h3>
            <p>
              These cookies remain on your device for a set period or
              until you delete them. They are used to remember your
              preferences and improve your experience on return visits.
            </p>
          </div>
        </section>

        <section id="managing-cookies">
          <h2>Managing Cookies</h2>
          <p>
            You have several options for managing cookies:
          </p>

          <div>
            <h3>Browser Settings</h3>
            <p>
              Most web browsers allow you to control cookies through
              their settings. You can:
            </p>
            <ul>
              <li>Block all cookies</li>
              <li>Allow cookies from specific sites</li>
              <li>Delete existing cookies</li>
              <li>Be notified when cookies are set</li>
            </ul>

            <h3>Browser-Specific Instructions</h3>
            <ul>
              <li>
                Chrome: Settings → Privacy and Security → Cookies and
                other site data
              </li>
              <li>
                Firefox: Options → Privacy & Security → Cookies and Site
                Data
              </li>
              <li>
                Safari: Preferences → Privacy → Cookies and website data
              </li>
              <li>Edge: Settings → Cookies and site permissions</li>
            </ul>
          </div>
        </section>

        <section id="impact-of-disabling-cookies">
          <h2>Impact of Disabling Cookies</h2>
          <p>
            While you can disable cookies, please note that this may
            affect your experience on our website. Some features may not
            work properly, and you may need to re-enter information more
            frequently.
          </p>
        </section>

        <section id="updates-to-this-policy">
          <h2>Updates to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time to
            reflect changes in our practices or applicable laws. We will
            notify you of any significant changes by posting the updated
            policy on our website.
          </p>
        </section>

        <section id="contact-us">
          <h2>Contact Us</h2>
          <p>
            If you have any questions about our use of cookies or this
            Cookie Policy, please contact us at:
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

export default CookiePolicy;
