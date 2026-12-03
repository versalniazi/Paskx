import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "How PASKX LIMITED collects, uses and protects your personal data under UK GDPR and the Data Protection Act 2018.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const email = siteConfig.email;
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      intro="We respect your privacy. This policy explains what personal data we collect, why we collect it and how we keep it safe."
    >
      <h2>1. Who we are</h2>
      <p>
        {siteConfig.legalName} (&quot;PASKX&quot;, &quot;we&quot;, &quot;us&quot;) is a digital marketing, SEO
        and website development agency serving businesses in the United Kingdom. We are the data
        controller for personal data collected through this website. You can contact us about
        privacy at <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>2. The data we collect</h2>
      <ul>
        <li>
          <strong>Enquiry data</strong> — when you use our contact, quote or service enquiry forms:
          your name, email address and, if you choose to give them, phone number, business name,
          website, service interests, budget, timeline and the content of your message.
        </li>
        <li>
          <strong>Newsletter data</strong> — your email address and your consent to receive emails,
          if you subscribe.
        </li>
        <li>
          <strong>Client data</strong> — contact and billing details, and information needed to
          deliver services if you become a client.
        </li>
        <li>
          <strong>Technical data</strong> — limited technical information such as IP address and
          browser type, processed by our hosting provider for security, and — only if you consent —
          analytics data about how you use the site. See our{" "}
          <Link href="/cookie-policy">Cookie Policy</Link>.
        </li>
      </ul>

      <h2>3. How and why we use your data</h2>
      <p>Under UK GDPR we must have a lawful basis for using personal data. We rely on:</p>
      <ul>
        <li>
          <strong>Legitimate interests</strong> — to respond to enquiries, prepare quotes and
          protect our website from spam and abuse.
        </li>
        <li>
          <strong>Contract</strong> — to deliver services to clients and take steps at your request
          before entering a contract.
        </li>
        <li>
          <strong>Consent</strong> — for our newsletter and for analytics or marketing cookies. You
          can withdraw consent at any time.
        </li>
        <li>
          <strong>Legal obligation</strong> — to keep financial records as required by law.
        </li>
      </ul>
      <p>We do not sell your personal data, and we do not use it for automated decision-making.</p>

      <h2>4. Who we share data with</h2>
      <p>We only share data with trusted service providers who help us run our business, such as:</p>
      <ul>
        <li>Website hosting (e.g. Vercel)</li>
        <li>Email delivery providers used to deliver form submissions to our inbox</li>
        <li>Email newsletter platforms, if you subscribe</li>
        <li>Analytics providers (e.g. Google Analytics), only with your consent</li>
        <li>Accountants and professional advisers, where necessary</li>
      </ul>
      <p>
        Some of these providers may process data outside the UK. Where they do, we make sure
        appropriate safeguards are in place, such as UK adequacy regulations or the International
        Data Transfer Agreement / Addendum.
      </p>

      <h2>5. How long we keep data</h2>
      <ul>
        <li>Enquiries that do not lead to work: up to 24 months, then deleted.</li>
        <li>Client records and invoices: 6 years after the end of the financial year, as required for tax purposes.</li>
        <li>Newsletter subscriptions: until you unsubscribe.</li>
      </ul>

      <h2>6. Your rights</h2>
      <p>Under UK data protection law you have the right to:</p>
      <ul>
        <li>access the personal data we hold about you;</li>
        <li>ask us to correct inaccurate data;</li>
        <li>ask us to delete your data;</li>
        <li>restrict or object to our processing;</li>
        <li>data portability; and</li>
        <li>withdraw consent at any time, where we rely on consent.</li>
      </ul>
      <p>
        To exercise any of these rights, email <a href={`mailto:${email}`}>{email}</a>. We will
        respond within one month.
      </p>

      <h2>7. Security</h2>
      <p>
        We use appropriate technical and organisational measures to protect your data, including
        encrypted (HTTPS) connections, access controls and reputable service providers. No method of
        transmission over the internet is completely secure, but we work hard to protect your
        information.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you have concerns about how we use your data, please contact us first so we can help. You
        also have the right to complain to the Information Commissioner&apos;s Office (ICO) at{" "}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </a>{" "}
        or by calling 0303 123 1113.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The latest version will always be available on
        this page with the date it was last updated.
      </p>
    </LegalPage>
  );
}
