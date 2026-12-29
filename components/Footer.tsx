import { person } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-body md:flex-row">
        <nav className="flex flex-wrap items-center gap-4">
          <a href="/" className="hover:text-bright">
            Home
          </a>
          <a href="/about" className="hover:text-bright">
            About
          </a>
          <a href="/about-christian-shibeshi" className="hover:text-bright">
            Fact sheet
          </a>
          <a href="/work" className="hover:text-bright">
            Case studies
          </a>
          <a href="/who-is-christian-shibeshi" className="hover:text-bright">
            Disambiguation
          </a>
          <a href={person.linkedin} rel="me" className="hover:text-bright">
            LinkedIn
          </a>
          <a href={person.github} rel="me" className="hover:text-bright">
            GitHub
          </a>
        </nav>
        <p>{person.location}</p>
      </div>
    </footer>
  );
}
