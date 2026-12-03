import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Terms & Conditions",
  description: "The terms and conditions that apply to services provided by PASKX LIMITED and the use of this website.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      intro="These terms explain how we work together. Please read them carefully before ordering any service."
    >
      <h2>1. About these terms</h2>
      <p>
        These terms apply to all services provided by {siteConfig.legalName} (&quot;PASKX&quot;,
        &quot;we&quot;, &quot;us&quot;) to you (&quot;the client&quot;), and to your use of this website. Your
        written proposal or quote, together with these terms, forms our agreement. If there is any
        conflict, the written proposal takes priority.
      </p>

      <h2>2. Quotes and proposals</h2>
      <p>
        Package prices published on our website are for the deliverables listed. Quotes are valid for
        30 days. Any work outside the agreed scope will be quoted separately and will only begin with
        your written approval.
      </p>

      <h2>3. Prices and payment</h2>
      <ul>
        <li>All prices are in pounds sterling (GBP). If VAT applies, it will be shown on your quote and invoice.</li>
        <li>
          <strong>Monthly packages</strong> are invoiced monthly in advance and have a minimum initial
          term of 3 months. After that they continue on a rolling monthly basis.
        </li>
        <li>
          <strong>One-time projects</strong> normally require a 50% deposit before work starts and the
          remaining 50% on completion, before the website is launched or transferred. Larger projects
          may be invoiced in agreed stages.
        </li>
        <li>Invoices are payable within 7 days unless agreed otherwise in writing.</li>
        <li>We may pause work on overdue accounts until payment is received.</li>
      </ul>

      <h2>4. What is not included</h2>
      <p>
        Unless stated in your proposal, our prices do not include: hosting; domain registration;
        premium software, theme or plugin licences; advertising spend; third-party subscriptions
        (such as Shopify plans or email platforms); stock imagery beyond standard licences;
        photography; or video production. These are paid directly by you to the provider.
      </p>

      <h2>5. Advertising spend</h2>
      <p>
        Advertising budgets are always separate from our management fees. Ad spend is paid by you
        directly to the advertising platform (for example Meta or Google). You remain responsible for
        your ad account, billing and compliance with each platform&apos;s policies.
      </p>

      <h2>6. Your responsibilities</h2>
      <ul>
        <li>Provide accurate information, content, images and access needed to deliver the work, in good time.</li>
        <li>Ensure you own or have permission to use any materials you supply to us.</li>
        <li>Review and approve work promptly. Delays in providing content or feedback may affect timelines.</li>
        <li>Make sure your products, services and claims comply with applicable laws and advertising standards.</li>
      </ul>

      <h2>7. Timescales and revisions</h2>
      <p>
        Turnaround times shown on our website are estimates that begin once we have received your
        content, access and any deposit. Each website package includes the number of revision rounds
        stated. Additional revisions or changes in scope may be charged at an agreed rate.
      </p>

      <h2>8. Results</h2>
      <p>
        Digital marketing and SEO outcomes depend on many factors outside our control, including
        search engine algorithms, competition, market conditions and your budget. <strong>We do not
        guarantee specific rankings, traffic, leads or sales.</strong> We do commit to carrying out
        the agreed work with reasonable skill and care and to reporting transparently.
      </p>

      <h2>9. Ownership and intellectual property</h2>
      <p>
        Once you have paid in full, you own the final website design and content we create
        specifically for you, subject to the licence terms of any third-party themes, plugins, fonts
        or software. Until payment is received in full, ownership remains with PASKX. We may show
        completed work in our portfolio unless you ask us not to.
      </p>

      <h2>10. Cancellation</h2>
      <ul>
        <li>
          Monthly packages can be cancelled with 30 days&apos; written notice after the minimum term.
        </li>
        <li>
          If a one-time project is cancelled after work has started, the deposit is non-refundable
          and we may invoice for work completed beyond the value of the deposit.
        </li>
        <li>
          If you are a consumer (not acting for a business), you may have a 14-day cancellation right
          under the Consumer Contracts Regulations. If you ask us to start work within that period, you
          may have to pay for work already carried out.
        </li>
      </ul>

      <h2>11. Limitation of liability</h2>
      <p>
        Nothing in these terms limits liability for death or personal injury caused by negligence, for
        fraud, or for anything else that cannot be limited by law. Otherwise, our total liability under
        any agreement is limited to the fees you have paid us in the 12 months before the claim. We are
        not liable for indirect or consequential losses, including loss of profit, revenue or data,
        or for issues caused by third-party platforms, hosting providers or software.
      </p>

      <h2>12. Confidentiality and data protection</h2>
      <p>
        We keep your business information confidential and process personal data in line with UK GDPR.
        See our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>13. Website use</h2>
      <p>
        The content of this website is for general information only. Portfolio items marked as
        &quot;sample concepts&quot; are illustrative and are not client projects. You may not copy or
        reproduce content from this website without our permission.
      </p>

      <h2>14. Governing law</h2>
      <p>
        These terms are governed by the law of England and Wales, and the courts of England and Wales
        have jurisdiction, unless you are a consumer living elsewhere in the UK, in which case you may
        also bring proceedings in your local courts.
      </p>

      <h2>15. Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPage>
  );
}
