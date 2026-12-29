import Link from "next/link";
import { person } from "@/lib/data";

const nav = [
  { href: "/about", label: "About" },
  { href: "/about-christian-shibeshi", label: "Fact sheet" },
  { href: "/work", label: "Work" },
  { href: "/who-is-christian-shibeshi", label: "Disambiguation" },
];

export default function SubHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="font-display text-sm font-bold text-bright">
          {person.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-body transition-colors hover:text-bright">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
