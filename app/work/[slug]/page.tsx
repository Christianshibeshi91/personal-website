import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubHeader from "@/components/SubHeader";
import Footer from "@/components/Footer";
import { person, projects } from "@/lib/data";
import { slugify } from "@/lib/slug";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: slugify(p.title) }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const project = projects.find((p) => slugify(p.title) === params.slug);
  if (!project) return { title: "Case study not found" };
  const title = `${project.title} — case study, Christian Shibeshi`;
  return {
    title,
    description: project.outcome,
    alternates: { canonical: `${person.siteUrl}/work/${params.slug}` },
    openGraph: { title, description: project.outcome, type: "article" },
  };
}

export default function CaseStudy({ params }: { params: Params }) {
  const project = projects.find((p) => slugify(p.title) === params.slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.title !== project.title).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.title} — case study`,
    about: project.tech.join(", "),
    author: { "@type": "Person", name: person.name, url: person.siteUrl },
    mainEntityOfPage: `${person.siteUrl}/work/${params.slug}`,
    publisher: { "@type": "Person", name: person.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SubHeader />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="mb-3 font-display text-xs uppercase tracking-[0.2em] text-violet">
          Case study · {project.tag}
        </p>
        <h1 className="font-display text-3xl font-bold leading-tight text-bright md:text-4xl">{project.title}</h1>
        <p className="mt-4 text-sm text-body">
          Delivered by <Link href="/about" className="text-cyan hover:underline">Christian Shibeshi</Link>, Power
          Platform SME · {person.location}
        </p>

        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-bright">Challenge</h2>
          <p className="mt-3 text-sm leading-relaxed text-body">{project.challenge}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-bright">Architecture</h2>
          <p className="mt-3 text-sm leading-relaxed text-body">{project.architecture}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-bright">Outcome</h2>
          <p className="mt-3 text-sm leading-relaxed text-body">{project.outcome}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-bold text-bright">Stack</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded border border-line px-2 py-1 text-xs text-body">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-lg font-bold text-bright">More case studies</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {related.map((r) => (
              <li key={r.title}>
                <Link href={`/work/${slugify(r.title)}`} className="text-cyan hover:underline">
                  {r.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/work" className="text-body hover:text-bright">
                All case studies
              </Link>
            </li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
