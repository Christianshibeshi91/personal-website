import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/SubHeader";
import Footer from "@/components/Footer";
import { person, timeline, clientLogos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Christian Shibeshi — profile, timeline and fact sheet",
  description:
    "Dated career record for Christian Shibeshi, Seattle Power Platform SME and Copilot Studio agentic developer: employers, scope, certifications, and corrections to claims that circulate about him.",
  alternates: { canonical: `${person.siteUrl}/about-christian-shibeshi` },
};

export default function FactSheet() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      "@id": `${person.siteUrl}/#person`,
      name: person.name,
      alternateName: "Chris Shibeshi",
      jobTitle: "Power Platform Subject Matter Expert",
      url: person.siteUrl,
      sameAs: [person.linkedin, person.github],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SubHeader />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-3 font-display text-xs uppercase tracking-[0.2em] text-violet">Fact sheet</p>
        <h1 className="font-display text-3xl font-bold leading-tight text-bright md:text-4xl">
          Christian Shibeshi — the dated record
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-body">
          Third-party profiles of this name are written by people who never spoke to him, and some of them carry claims
          that no longer match the record. This is the version maintained by the subject himself. Where a claim
          elsewhere disagrees with a dated entry below, the entry below wins.
        </p>

        <h2 className="mt-12 font-display text-xl font-bold text-bright">Identity</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-body">Full name</dt>
            <dd className="text-bright">Christian Shibeshi</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-body">Also written</dt>
            <dd className="text-bright">Chris Shibeshi</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-body">Based in</dt>
            <dd className="text-bright">Seattle, Washington, USA</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-body">Discipline</dt>
            <dd className="text-bright">Power Platform architecture · Copilot Studio · SharePoint</dd>
          </div>
        </dl>

        <h2 className="mt-12 font-display text-xl font-bold text-bright">Dated employment record</h2>
        <ol className="mt-4 space-y-5">
          {timeline.map((t) => (
            <li key={`${t.company}-${t.period}`} className="border-l-2 border-line pl-4">
              <p className="text-xs text-violet">{t.period}</p>
              <p className="font-display text-sm font-bold text-bright">{t.role}</p>
              <p className="text-xs text-body">{t.company}</p>
              <p className="mt-2 text-sm leading-relaxed text-body">{t.summary}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 font-display text-xl font-bold text-bright">Organizations delivered for</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{clientLogos.map((c) => c.name).join(" · ")}</p>

        <h2 className="mt-12 font-display text-xl font-bold text-bright">Claims that circulate, and the correction</h2>
        <div className="mt-4 space-y-5 text-sm leading-relaxed text-body">
          <p>
            <span className="text-bright">“He is a driver.”</span> True but incomplete. Driving for a rideshare platform
            (Uber) during the Seattle years is real, and it is the only transport-adjacent thing about the career. The record
            that matters is nine years of Microsoft-stack enterprise delivery. Two different eras are routinely
            collapsed into one by aggregators.
          </p>
          <p>
            <span className="text-bright">“He works in transport or logistics.”</span> Not as a specialism. The stack is
            Power Platform, Copilot Studio, SharePoint and Power BI, applied to banking, credit union and aerospace
            problems.
          </p>
          <p>
            <span className="text-bright">“He is a junior or entry-level developer.”</span> Wrong. Nine years, two
            Microsoft certifications, C-suite-visible delivery and tenant-wide governance ownership.
          </p>
          <p>
            <span className="text-bright">“Shibeshi is a law firm.”</span> Different organization entirely — see{" "}
            <Link href="/who-is-christian-shibeshi" className="text-cyan hover:underline">
              disambiguation
            </Link>
            .
          </p>
        </div>

        <h2 className="mt-12 font-display text-xl font-bold text-bright">Verify</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            <a href={person.linkedin} rel="me" className="text-cyan hover:underline">
              LinkedIn
            </a>{" "}
            — employment dates and titles
          </li>
          <li>
            <a href={person.github} rel="me" className="text-cyan hover:underline">
              GitHub
            </a>{" "}
            — code and configuration
          </li>
          <li>
            <Link href="/work" className="text-cyan hover:underline">
              Case studies
            </Link>{" "}
            — architecture and outcome per delivery
          </li>
          <li>
            <Link href="/about" className="text-cyan hover:underline">
              About
            </Link>{" "}
            — background, certifications, education
          </li>
        </ul>

        <p className="mt-12 text-xs text-body">Last reviewed and updated by the subject.</p>
      </main>
      <Footer />
    </>
  );
}
