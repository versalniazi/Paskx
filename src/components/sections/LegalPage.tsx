import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { siteConfig } from "@/lib/site";

export const LEGAL_LAST_UPDATED = "3 December 2026";

export function LegalPage({
  title,
  path,
  intro,
  children,
}: {
  title: string;
  path: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero breadcrumbs={[{ name: title, path }]} eyebrow="Legal" title={title} intro={intro} />
      <section className="section bg-white">
        <div className="container-page max-w-3xl">
          <p className="rounded-xl bg-surface px-5 py-4 text-sm text-muted">
            Last updated: <strong className="text-ink">{LEGAL_LAST_UPDATED}</strong>. Published by{" "}
            {siteConfig.legalName}
            {siteConfig.companyNumber ? ` (company number ${siteConfig.companyNumber})` : ""}
            {siteConfig.registeredOffice ? `, registered office: ${siteConfig.registeredOffice}` : ""}.
          </p>
          <div className="prose-legal mt-4">{children}</div>
        </div>
      </section>
    </>
  );
}
