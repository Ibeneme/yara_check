import LegalPage from "@/components/layout/LegalPage";

const sections = [
  { id: "acceptance-of-terms", title: "Acceptance of Terms" },
  { id: "description-of-service", title: "Description of Service" },
  { id: "user-responsibilities", title: "User Responsibilities" },
  { id: "prohibited-activities", title: "Prohibited Activities" },
  { id: "fees-and-payments", title: "Fees and Payments" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "disclaimer-of-warranties", title: "Disclaimer of Warranties" },
  { id: "limitation-of-liability", title: "Limitation of Liability" },
  { id: "privacy", title: "Privacy" },
  { id: "termination", title: "Termination" },
  { id: "changes-to-terms", title: "Changes to Terms" },
  { id: "governing-law", title: "Governing Law" },
  { id: "contact-information", title: "Contact Information" },
];

const TermsOfService = () => (
    <LegalPage title="Terms of Service" sections={sections}>
        <section id="acceptance-of-terms">
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing and using YaraCheck's services, you accept and
            agree to be bound by the terms and provision of this
            agreement. If you do not agree to abide by the above, please
            do not use this service.
          </p>
        </section>

        <section id="description-of-service">
          <h2>Description of Service</h2>
          <p>
            YaraCheck provides a comprehensive platform for reporting
            and verifying various types of incidents and items. Our
            services include:
          </p>
          <ul>
            <li>
              Device tracking and reporting (smartphones, tablets,
              laptops)
            </li>
            <li>Vehicle recovery and stolen vehicle reports</li>
            <li>Missing person reports and verification</li>
            <li>
              Personal item recovery (jewelry, documents, valuables)
            </li>
            <li>Pet recovery services</li>
            <li>Household item reports</li>
            <li>Account security and compromise reporting</li>
            <li>Reputation monitoring and reporting</li>
            <li>Anonymous tip submission system</li>
            <li>Real-time chat support and communication</li>
            <li>
              Analytics and reporting dashboards for administrators
            </li>
            <li>Multi-language support for global accessibility</li>
          </ul>
        </section>

        <section id="user-responsibilities">
          <h2>User Responsibilities</h2>
          <div>
            <h3>Accurate Information</h3>
            <p>
              You agree to provide accurate, complete, and current
              information when submitting reports or creating accounts.
            </p>

            <h3>Lawful Use</h3>
            <p>
              You agree to use our services only for lawful purposes and
              in compliance with all applicable laws and regulations.
            </p>

            <h3>Account Security</h3>
            <p>
              You are responsible for maintaining the confidentiality of
              your account credentials and for all activities under your
              account.
            </p>
          </div>
        </section>

        <section id="prohibited-activities">
          <h2>Prohibited Activities</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Submit false or misleading information</li>
            <li>Use the service for fraudulent purposes</li>
            <li>Interfere with or disrupt the service</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Harass or intimidate other users</li>
          </ul>
        </section>

        <section id="fees-and-payments">
          <h2>Fees and Payments</h2>
          <div>
            <h3>Service Fees</h3>
            <p>
              Service fees vary by report type and are calculated using
              dynamic pricing based on location and report complexity.
              Fees help maintain our verification systems, global
              infrastructure, and 24/7 support services.
            </p>

            <h3>Payment Methods</h3>
            <p>
              We accept payments through multiple secure processors
              including Stripe (international), Paystack (Africa), and
              Flutterwave (Africa and global). All transactions are
              encrypted and processed through PCI DSS compliant systems.
            </p>

            <h3>Payment Terms</h3>
            <p>
              All fees are due immediately upon report submission.
              Payment confirmation is required before report processing
              begins.
            </p>

            <h3>Refund Policy</h3>
            <p>
              Fees are generally non-refundable once a report has been
              processed and entered into our verification database.
              Refunds may be considered for technical failures or
              exceptional circumstances at our sole discretion.
            </p>
          </div>
        </section>

        <section id="intellectual-property">
          <h2>Intellectual Property</h2>
          <p>
            All content and materials on YaraCheck, including but not
            limited to text, graphics, logos, and software, are the
            property of YaraCheck or its licensors and are protected by
            copyright and other intellectual property laws.
          </p>
        </section>

        <section id="disclaimer-of-warranties">
          <h2>Disclaimer of Warranties</h2>
          <p>
            YaraCheck provides its services "as is" without warranties
            of any kind. We do not guarantee the accuracy, completeness,
            or reliability of any information on our platform. Use of
            our services is at your own risk.
          </p>
        </section>

        <section id="limitation-of-liability">
          <h2>Limitation of Liability</h2>
          <p>
            YaraCheck shall not be liable for any indirect, incidental,
            special, consequential, or punitive damages arising out of
            your use of our services, even if we have been advised of
            the possibility of such damages.
          </p>
        </section>

        <section id="privacy">
          <h2>Privacy</h2>
          <p>
            Your privacy is important to us. Please review our Privacy
            Policy, which also governs your use of our services, to
            understand our practices.
          </p>
        </section>

        <section id="termination">
          <h2>Termination</h2>
          <p>
            We may terminate or suspend your access to our services
            immediately, without prior notice, for any reason, including
            breach of these Terms of Service.
          </p>
        </section>

        <section id="changes-to-terms">
          <h2>Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time.
            Changes will be effective immediately upon posting. Your
            continued use of the service constitutes acceptance of the
            modified terms.
          </p>
        </section>

        <section id="governing-law">
          <h2>Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance
            with applicable laws, without regard to conflict of law
            principles.
          </p>
        </section>

        <section id="contact-information">
          <h2>Contact Information</h2>
          <p>
            If you have any questions about these Terms of Service,
            please contact us at:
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

export default TermsOfService;
