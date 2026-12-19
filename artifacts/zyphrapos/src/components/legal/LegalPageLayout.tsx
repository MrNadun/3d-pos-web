import React, { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, CalendarClock, ChevronRight, FileText, Mail, Scale } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LEGAL, LEGAL_LINKS } from "@/lib/legal-config";

export interface LegalSectionMeta {
  id: string;
  title: string;
}

interface LegalPageLayoutProps {
  title: string;
  description: string;
  path: string;
  summary: React.ReactNode;
  effectiveDate: string;
  lastUpdated: string;
  sections: LegalSectionMeta[];
  children: React.ReactNode;
}

function readMeta(attribute: "name" | "property", key: string): string | null {
  return document.head
    .querySelector(`meta[${attribute}="${key}"]`)
    ?.getAttribute("content") ?? null;
}

function writeMeta(attribute: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

/**
 * Keeps the document title, description, social tags and canonical URL in sync
 * with the policy being viewed, and restores the previous values on unmount.
 */
function useDocumentMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const previousTitle = document.title;
    const entries: Array<["name" | "property", string, string | null]> = [
      ["name", "description", readMeta("name", "description")],
      ["property", "og:title", readMeta("property", "og:title")],
      ["property", "og:description", readMeta("property", "og:description")],
      ["property", "og:type", readMeta("property", "og:type")],
      ["name", "twitter:title", readMeta("name", "twitter:title")],
      ["name", "twitter:description", readMeta("name", "twitter:description")],
    ];

    document.title = title;
    writeMeta("name", "description", description);
    writeMeta("property", "og:title", title);
    writeMeta("property", "og:description", description);
    writeMeta("property", "og:type", "article");
    writeMeta("name", "twitter:title", title);
    writeMeta("name", "twitter:description", description);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    const createdCanonical = !canonical;
    const previousCanonical = canonical?.getAttribute("href") ?? null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${path}`;

    return () => {
      document.title = previousTitle;
      entries.forEach(([attribute, key, previous]) => {
        if (previous === null) {
          document.head
            .querySelector(`meta[${attribute}="${key}"]`)
            ?.remove();
        } else {
          writeMeta(attribute, key, previous);
        }
      });
      if (createdCanonical) canonical?.remove();
      else if (previousCanonical) canonical?.setAttribute("href", previousCanonical);
    };
  }, [title, description, path]);
}

function useActiveSection(sections: LegalSectionMeta[]) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: [0, 1] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return active;
}

const LINK_ICONS: Record<
  string,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  "/privacy-policy": FileText,
  "/terms": Scale,
  "/refund-policy": CalendarClock,
};

export function LegalPageLayout({
  title,
  description,
  path,
  summary,
  effectiveDate,
  lastUpdated,
  sections,
  children,
}: LegalPageLayoutProps) {
  useDocumentMeta(`${title} | ${LEGAL.brandName}`, description, path);
  const active = useActiveSection(sections);
  const related = useMemo(
    () => LEGAL_LINKS.filter((link) => link.href !== path),
    [path],
  );

  return (
    <div
      id="top"
      className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30"
    >
      <Navbar />
      <main className="relative pt-28 sm:pt-32">
        {/* Ambient background, consistent with the landing sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(ellipse, rgba(0,174,239,0.10) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "linear-gradient(to bottom, black 0%, transparent 60%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, transparent 60%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/45">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 rounded transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3 w-3" />
              </li>
              <li className="text-white/35">Legal</li>
              <li aria-hidden="true">
                <ChevronRight className="h-3 w-3" />
              </li>
              <li aria-current="page" className="text-white/70">
                {title}
              </li>
            </ol>
          </nav>

          {/* Header */}
          <header className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Legal
            </div>
            <h1 className="mb-5 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="text-base leading-relaxed text-white/55 sm:text-lg">
              {summary}
            </p>

            <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-xs">
              <div>
                <dt className="font-semibold uppercase tracking-[0.12em] text-white/35">
                  Effective date
                </dt>
                <dd className="mt-1 font-medium text-white/70">{effectiveDate}</dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.12em] text-white/35">
                  Last updated
                </dt>
                <dd className="mt-1 font-medium text-white/70">{lastUpdated}</dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.12em] text-white/35">
                  Governing law
                </dt>
                <dd className="mt-1 font-medium text-white/70">
                  {LEGAL.jurisdiction}
                </dd>
              </div>
            </dl>
          </header>

          {/* Related policy switcher */}
          <nav
            aria-label="Legal policies"
            className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6"
          >
            {LEGAL_LINKS.map((link) => {
              const Icon = LINK_ICONS[link.href] ?? FileText;
              const isCurrent = link.href === path;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                    isCurrent
                      ? "border-primary/45 bg-primary/15 text-primary"
                      : "border-white/10 bg-white/[0.03] text-white/60 hover:border-primary/35 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile table of contents */}
          <details className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 lg:hidden">
            <summary className="cursor-pointer list-none text-sm font-semibold text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60">
              On this page
              <span className="ml-2 text-xs font-normal text-white/40">
                ({sections.length} sections)
              </span>
            </summary>
            <ol className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded px-1 py-0.5 text-sm text-white/55 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
            {/* Desktop table of contents */}
            <aside className="hidden lg:block">
              <nav
                aria-label="Table of contents"
                className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2"
              >
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
                  On this page
                </p>
                <ol className="space-y-1 border-l border-white/10">
                  {sections.map((section) => {
                    const isActive = active === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          aria-current={isActive ? "location" : undefined}
                          className={`-ml-px block border-l-2 py-1.5 pl-3 text-[13px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                            isActive
                              ? "border-primary text-primary"
                              : "border-transparent text-white/45 hover:border-white/25 hover:text-white/75"
                          }`}
                        >
                          {section.title}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </aside>

            {/* Document body */}
            <article className="min-w-0">
              <div className="rounded-3xl border border-white/10 bg-[#080c14]/75 p-6 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.95)] backdrop-blur-sm sm:p-9 lg:p-11">
                <div className="legal-prose mx-auto max-w-[70ch] space-y-10">
                  {children}
                </div>

                <div className="mx-auto mt-12 max-w-[70ch] border-t border-white/10 pt-8">
                  <div className="rounded-2xl border border-primary/20 bg-primary/[0.06] p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Questions about this policy?
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-white/55">
                          Contact {LEGAL.legalEntityName} at{" "}
                          <a
                            href={`mailto:${LEGAL.privacyEmail}`}
                            className="font-medium text-primary underline underline-offset-2"
                          >
                            {LEGAL.privacyEmail}
                          </a>
                          . Include your business name and the policy you are
                          asking about so we can respond faster.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/35">
                    <span>
                      This document is an implementation draft and should be
                      reviewed by a qualified Sri Lankan legal professional
                      before publication.
                    </span>
                    <a
                      href="#top"
                      className="font-semibold text-white/50 underline underline-offset-2 transition-colors hover:text-primary"
                    >
                      Back to top
                    </a>
                  </div>
                </div>
              </div>

              {/* Related policies below the document */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {related.map((link) => {
                  const Icon = LINK_ICONS[link.href] ?? FileText;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-primary/30 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10">
                        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-white/85 transition-colors group-hover:text-primary">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-white/45">
                          {link.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-32"
    >
      <h2
        id={`${id}-heading`}
        className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export function LegalCallout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-primary/20 bg-primary/[0.06] p-4 sm:p-5">
      <p className="mb-1 text-sm font-semibold text-white">{title}</p>
      <div className="text-sm leading-relaxed text-white/60">{children}</div>
    </div>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="legal-placeholder"
      title="To be confirmed and replaced before publication"
    >
      {children}
    </span>
  );
}
