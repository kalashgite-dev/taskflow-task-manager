import Link from "next/link";

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-coral via-amber-glow to-violet-glow shadow-[0_8px_24px_-6px_rgba(255,92,138,0.8)] transition-transform group-hover:rotate-6">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-ink-950" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight">
        Task<span className="text-sunset">Flow</span>
      </span>
    </Link>
  );
}
