import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/SubHeader";
import Footer from "@/components/Footer";
import { person, projects } from "@/lib/data";
import { slugify } from "@/lib/slug";

export const metadata: Metadata = {
  title: "Case studies — Christian Shibeshi, Power Platform",
  description:
    "Enterprise Power Platform and Copilot Studio case studies: GRC compliance for federal banking, loan-approval automation, aerospace safety incident reporting, tenant governance and executive analytics.",
  alternates: { canonical: `${person.siteUrl}/work` },
};

export default function WorkIndex() {
  return (
    <>
      <SubHeader />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-3 font-display text-xs uppercase tracking-[0.2em] text-violet">Case studies</p>
        <h1 className="font-display text-3xl font-bold leading-tight text-bright md:text-4xl">
          Enterprise solutions, real outcomes
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-body">
          Selected delivery work by Christian Shibeshi across regulated banking, aerospace, credit union and enterprise
          tenants — written up as challenge, architecture and outcome.
        </p>

        <div className="mt-10 space-y-4">
          {projects.map((p) => (
            <article key={p.title} className="glass p-5">
              <p className="text-xs uppercase tracking-wide text-violet">{p.tag}</p>
              <h2 className="mt-2 font-display text-lg font-bold text-bright">
                <Link href={`/work/${slugify(p.title)}`} className="hover:underline">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-body">{p.challenge}</p>
            </article>
          ))}
        </div>

        <p className="mt-12 text-sm">
          <Link href="/about" className="text-cyan hover:underline">
            Background, certifications and experience
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
