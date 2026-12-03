import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { CookieSettingsButton } from "@/components/layout/CookieConsent";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Cookie Policy",
  description: "How PASKX LIMITED uses cookies on this website and how you can manage your cookie preferences.",
  path: "/cookie-policy",
});

const cookies = [
  { name: "paskx_consent", purpose: "Remembers your cookie choices", type: "Strictly necessary", duration: "6 months" },
  { name: "_ga", purpose: "Google Analytics — distinguishes users (only with consent)", type: "Analytics", duration: "2 years" },
  { name: "_ga_<ID>", purpose: "Google Analytics — maintains session state (only with consent)", type: "Analytics", duration: "2 years" },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      path="/cookie-policy"
      intro="This policy explains what cookies are, which cookies we use and how you can control them."
    >
      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files placed on your device when you visit a website. They help the
        website work, remember your preferences and, with your permission, help us understand how the
        site is used.
      </p>

      <h2>How we use cookies</h2>
      <p>
        In line with the UK Privacy and Electronic Communications Regulations (PECR), we only set
        strictly necessary cookies by default. Analytics and marketing cookies are only set if you
        choose to accept them in our cookie banner.
      </p>
      <ul>
        <li>
          <strong>Strictly necessary</strong> — required for the website to work, such as remembering
          your cookie choices. These cannot be switched off.
        </li>
        <li>
          <strong>Analytics</strong> — help us understand which pages are useful so we can improve
          the website. Only used with your consent.
        </li>
        <li>
          <strong>Marketing</strong> — help us measure the effectiveness of our advertising. Only
          used with your consent.
        </li>
      </ul>

      <h2>Cookies we use</h2>
      <div className="mb-6 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-surface text-navy-900">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Cookie</th>
              <th scope="col" className="px-4 py-3 font-semibold">Purpose</th>
              <th scope="col" className="px-4 py-3 font-semibold">Type</th>
              <th scope="col" className="px-4 py-3 font-semibold">Duration</th>
            </tr>
          </thead>
          <tbody className="text-muted">
            {cookies.map((c) => (
              <tr key={c.name} className="border-t border-line">
                <td className="px-4 py-3 font-mono text-xs text-ink">{c.name}</td>
                <td className="px-4 py-3">{c.purpose}</td>
                <td className="px-4 py-3">{c.type}</td>
                <td className="px-4 py-3">{c.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Analytics cookies are only used if Google Analytics has been enabled on this website and you
        have consented. Third-party sites we link to (such as WhatsApp) have their own cookie
        policies.
      </p>

      <h2>Managing your preferences</h2>
      <p>
        You can change or withdraw your consent at any time:{" "}
        <CookieSettingsButton className="font-medium text-brand-600 underline underline-offset-2 hover:text-brand-700" />
        . You can also block or delete cookies in your browser settings, although some parts of the
        site may not work properly without strictly necessary cookies.
      </p>

      <h2>More information</h2>
      <p>
        For more about how we handle personal data, see our <Link href="/privacy-policy">Privacy Policy</Link>.
        If you have questions, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPage>
  );
}
