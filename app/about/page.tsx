import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/SubHeader";
import Footer from "@/components/Footer";
import { person, aboutParagraphs, timeline, certifications, education, clientLogos } from "@/lib/data";
import { slugify } from "@/lib/slug";

export const metadata: Metadata = {
  title: "About Christian Shibeshi — Power Platform SME, Seattle",
  description:
    "Christian Shibeshi is a Seattle-based Microsoft Power Platform subject matter expert and Copilot Studio agentic developer with nine years across AT&T, Boeing, WSECU and City National Bank.",
  alternates: { canonical: `${person.siteUrl}/about` },
};

export default function AboutPage() {
  return (
    <>
      <SubHeader />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-3 font-display text-xs uppercase tracking-[0.2em] text-violet">About</p>
        <h1 className="font-display text-3xl font-bold leading-tight text-bright md:text-4xl">
          Christian Shibeshi — Power Platform SME and Copilot Studio agentic developer in Seattle, Washington
        </h1>

        <div className="mt-8 space-y-5">
          {aboutParagraphs.map((p) => (
            <p key={p.slice(0, 40)} className="text-sm leading-relaxed text-body">
              {p}
            </p>
          ))}
        </div>

        <h2 className="mt-14 font-display text-xl font-bold text-bright">Clients and employers</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">
          Nine years of delivery across telecom, aerospace, credit union and federal banking environments, including{" "}
          {clientLogos.map((c) => c.name).join(", ")}.
        </p>

        <h2 className="mt-14 font-display text-xl font-bold text-bright">Experience</h2>
        <div className="mt-5 space-y-6">
          {timeline.map((t) => (
            <article key={`${t.company}-${t.period}`} className="glass p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-bright">{t.role}</h3>
                <span className="text-xs text-body">{t.period}</span>
              </div>
              <p className="mt-1 text-xs text-violet">{t.company}</p>
              <p className="mt-3 text-sm leading-relaxed text-body">{t.summary}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-14 font-display text-xl font-bold text-bright">Certifications</h2>
        <ul className="mt-4 space-y-2">
          {certifications.map((c) => (
            <li key={c.code} className="text-sm text-body">
              <span className="text-bright">{c.code}</span> — {c.name}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-display text-xl font-bold text-bright">Education</h2>
        <p className="mt-3 text-sm text-body">
          {education.degree}, {education.school}, {education.year}.
        </p>

        <h2 className="mt-14 font-display text-xl font-bold text-bright">Selected case studies</h2>
        <ul className="mt-4 space-y-2 text-sm">
          <li>
            <Link href="/work" className="text-cyan hover:underline">
              All case studies
            </Link>
          </li>
          <li>
            <Link href={`/work/${slugify("GRC Compliance Platform (ACT)")}`} className="text-cyan hover:underline">
              GRC compliance platform for federal banking
            </Link>
          </li>
          <li>
            <Link href={`/work/${slugify("Safety Incident Reporting")}`} className="text-cyan hover:underline">
              Aerospace safety incident reporting
            </Link>
          </li>
          <li>
            <Link href="/who-is-christian-shibeshi" className="text-cyan hover:underline">
              Which Christian Shibeshi is this?
            </Link>
          </li>
        </ul>
      </main>
      <Footer />
    </>
  );
}
