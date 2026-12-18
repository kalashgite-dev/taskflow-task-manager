// © Kalash Gite. All rights reserved.
import Link from "next/link";
import type { ReactNode } from "react";

export type LegalSection = {
  heading: string;
  body: ReactNode;
};

export default function LegalPage({
  title,
  intro,
  updated,
  sections,
  children,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  children?: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <Link href="/" className="btn btn-ghost !px-4 !py-2 !text-xs">
        ← Back to TaskFlow
      </Link>
      <article className="glass rise mt-6 rounded-3xl p-7 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-glow">Legal</p>
        <h1 className="font-display mt-2 text-4xl font-black tracking-tight sm:text-5xl">
          <span className="text-sunset">{title}</span>
        </h1>
        <p className="mt-2 text-xs text-white/45">Last updated: {updated}</p>
        <p className="mt-6 leading-relaxed text-white/70">{intro}</p>

        <div className="mt-8 space-y-8">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-xl font-extrabold">{s.heading}</h2>
              <div className="mt-2 space-y-3 text-sm leading-relaxed text-white/65">{s.body}</div>
            </section>
          ))}
        </div>

        {children}

        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-white/45">
          TaskFlow is designed and developed by <strong className="text-white/75">Kalash Gite</strong>. ©{" "}
          {new Date().getFullYear()} Kalash Gite. All rights reserved.
        </p>
      </article>
    </main>
  );
}
