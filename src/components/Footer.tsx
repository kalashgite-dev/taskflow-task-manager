import Link from "next/link";

const LEGAL_LINKS = [
  { href: "/terms", label: "Terms of Service" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookies Policy" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-16 border-t border-white/10 bg-ink-950/60 px-6 py-8 text-center backdrop-blur">
      <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold">
        {LEGAL_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="text-white/70 transition hover:text-amber-glow">
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="mt-5 text-sm font-semibold text-white/85">
        © {year} <span className="text-sunset font-extrabold">Kalash Gite</span>. All rights reserved.
      </p>
      <p className="mt-1.5 text-xs text-white/45">
        Designed &amp; developed by Kalash Gite · Unauthorized copying, distribution or reuse of this
        project or its source code is prohibited without written permission.
      </p>
    </footer>
  );
}
