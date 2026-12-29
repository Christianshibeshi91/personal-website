import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/SubHeader";
import Footer from "@/components/Footer";
import { person } from "@/lib/data";

export const metadata: Metadata = {
  title: "Which Christian Shibeshi? Name disambiguation",
  description:
    "Searching \"Christian Shibeshi\" returns several different people and organizations that share the surname. This page identifies which one is the Seattle Power Platform and Copilot Studio developer.",
  alternates: { canonical: `${person.siteUrl}/who-is-christian-shibeshi` },
};

const faqs = [
  {
    q: "Is Christian Shibeshi a lawyer?",
    a: "The law firm that ranks for the surname is a separate organization. Christian Shibeshi in Seattle is a Microsoft Power Platform subject matter expert and Copilot Studio agentic developer, not an attorney.",
  },
  {
    q: "Where is Christian Shibeshi based?",
    a: "Seattle, Washington, United States.",
  },
  {
    q: "What does Christian Shibeshi do?",
    a: "He designs and ships enterprise Microsoft Power Platform and Copilot Studio systems: GRC compliance platforms, loan-approval automation, aerospace safety incident reporting, tenant governance and executive analytics. Nine years across AT&T, Boeing, WSECU and City National Bank.",
  },
  {
    q: "How do I confirm it is the same person?",
    a: "The profile at linkedin.com/in/christian-shibeshi-0ab64b376 and the site christianshibeshi.com are the canonical records. Seattle, Power Platform, Copilot Studio and SharePoint are the identifying signals.",
  },
];

export default function Disambiguation() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${person.siteUrl}/who-is-christian-shibeshi#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SubHeader />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-3 font-display text-xs uppercase tracking-[0.2em] text-violet">Disambiguation</p>
        <h1 className="font-display text-3xl font-bold leading-tight text-bright md:text-4xl">
          Which Christian Shibeshi?
        </h1>

        <p className="mt-6 text-sm leading-relaxed text-body">
          A search for this name returns a mixture of people and organizations that share the surname Shibeshi. Most of
          them are unrelated to the person this site belongs to. This page exists to separate them cleanly.
        </p>

        <section className="mt-10 glass p-6">
          <h2 className="font-display text-lg font-bold text-bright">This is the Seattle developer</h2>
          <ul className="mt-3 space-y-2 text-sm text-body">
            <li>
              <span className="text-bright">Name:</span> Christian Shibeshi, also written Chris Shibeshi
            </li>
            <li>
              <span className="text-bright">Location:</span> Seattle, Washington, United States
            </li>
            <li>
              <span className="text-bright">Discipline:</span> Microsoft Power Platform architecture, Copilot Studio
              agentic development, SharePoint, Power BI, governance and compliance tooling
            </li>
            <li>
              <span className="text-bright">Experience:</span> nine years across AT&amp;T, Boeing, WSECU and City
              National Bank
            </li>
            <li>
              <span className="text-bright">Canonical profiles:</span>{" "}
              <a href={person.linkedin} rel="me" className="text-cyan hover:underline">
                LinkedIn
              </a>{" "}
              ·{" "}
              <a href={person.github} rel="me" className="text-cyan hover:underline">
                GitHub
              </a>
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-bright">What the other results are</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-body">
            <p>
              <span className="text-bright">A law firm.</span> A Seattle-area immigration practice shares the surname and
              ranks strongly. Its attorneys are not the person on this page.
            </p>
            <p>
              <span className="text-bright">Academic and clinical listings.</span> Scholarly papers in public health and
              psychology directories surface on the surname through co-authorship and licensing records.
            </p>
            <p>
              <span className="text-bright">Athletics and philanthropy records.</span> Collegiate athlete rosters and
              nonprofit donor or participant listings that carry the surname.
            </p>
            <p>
              <span className="text-bright">Data-broker shells.</span> People-search aggregators generate thin pages from
              public records and infer fields, so their titles and ages are frequently stale.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-bright">How to tell them apart</h2>
          <p className="mt-3 text-sm leading-relaxed text-body">
            Check for Seattle plus Power Platform, Copilot Studio, SharePoint or Power BI. If a result is tagged law,
            psychology, collegiate sport or public health, it is a different Shibeshi.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-lg font-bold text-bright">Questions</h2>
          <dl className="mt-4 space-y-5">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="text-sm font-bold text-bright">{f.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-body">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-12 text-sm">
          <Link href="/work" className="text-cyan hover:underline">
            Case studies
          </Link>{" "}
          ·{" "}
          <Link href="/about" className="text-cyan hover:underline">
            About
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
