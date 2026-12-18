import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const features = [
  {
    icon: "🔐",
    title: "Secure Authentication",
    text: "Registration and login with scrypt-hashed passwords and HttpOnly, database-backed sessions.",
  },
  {
    icon: "⏰",
    title: "Smart Deadlines",
    text: "Set due dates and see live countdowns. Overdue work glows red so nothing slips through.",
  },
  {
    icon: "📈",
    title: "Progress Tracking",
    text: "Drag a slider to update progress. Status updates automatically and your overall completion ring follows.",
  },
  {
    icon: "🗂️",
    title: "Priorities & Categories",
    text: "Organise by priority and category, then search, filter and sort in a click.",
  },
  {
    icon: "🛡️",
    title: "Private by Design",
    text: "Every REST API call is scoped to the signed-in user, so your tasks stay yours.",
  },
  {
    icon: "⚡",
    title: "Blazing Fast",
    text: "Optimistic UI updates on top of a typed PostgreSQL backend keep everything instant.",
  },
];

const stack = ["TypeScript", "Next.js", "React", "REST API", "PostgreSQL", "SQL / Drizzle ORM", "HTML5", "CSS3"];

export default async function LandingPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <main className="mx-auto w-full max-w-6xl px-6">
      <header className="flex items-center justify-between py-6">
        <Logo />
        <nav className="flex items-center gap-3">
          <Link href="/login" className="btn btn-ghost">Sign in</Link>
          <Link href="/register" className="btn btn-primary hidden sm:inline-flex">Get started</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="grid items-center gap-12 pb-20 pt-10 lg:grid-cols-2 lg:pt-16">
        <div className="rise">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-glow">
            <span className="h-2 w-2 animate-pulse rounded-full bg-mint" /> Full-stack task manager
          </span>
          <h1 className="font-display mt-6 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Plan. Track.
            <br />
            <span className="text-sunset">Finish.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            TaskFlow turns your to-do list into a glowing command centre — secure accounts,
            deadlines that keep you honest, and progress you can actually see.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/register" className="btn btn-primary !px-7 !py-3.5 !text-base">
              Create free account →
            </Link>
            <Link href="/login" className="btn btn-ghost !px-7 !py-3.5 !text-base">
              I have an account
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/45">Built by Kalash Gite · No credit card, no clutter.</p>
        </div>

        {/* Mock preview */}
        <div className="rise relative" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-coral/30 via-violet-glow/25 to-cyan-glow/20 blur-3xl" />
          <div className="glass relative rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/50">Today&apos;s momentum</p>
                <p className="font-display mt-1 text-3xl font-extrabold">72% complete</p>
              </div>
              <div
                className="grid h-20 w-20 place-items-center rounded-full"
                style={{ background: "conic-gradient(#ff5c8a 0 40%, #ffb347 40% 72%, rgba(255,255,255,.1) 72% 100%)" }}
              >
                <div className="grid h-[3.9rem] w-[3.9rem] place-items-center rounded-full bg-ink-900 text-sm font-bold">72%</div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {[
                { t: "Ship portfolio redesign", p: 85, tag: "High", c: "text-coral", due: "Due tomorrow" },
                { t: "REST API documentation", p: 55, tag: "Medium", c: "text-amber-glow", due: "In 3 days" },
                { t: "Prepare interview notes", p: 100, tag: "Done", c: "text-mint", due: "Completed" },
              ].map((x) => (
                <div key={x.t} className="rounded-2xl border border-white/10 bg-ink-950/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold">{x.t}</p>
                    <span className={`text-xs font-bold ${x.c}`}>{x.tag}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full ${x.p === 100 ? "bar-fill-done" : "bar-fill"}`} style={{ width: `${x.p}%` }} />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-white/50">
                    <span>{x.due}</span>
                    <span>{x.p}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="pb-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Everything you need to <span className="text-aurora">get it done</span>
          </h2>
          <p className="mt-3 text-white/60">A complete backend, database and frontend — working together.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="glass rise rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5"
              style={{ animationDelay: `${0.05 * i}s` }}
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-2xl">{f.icon}</div>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section className="glass mb-6 rounded-3xl px-6 py-10 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-white/50">Under the hood</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {stack.map((s) => (
            <span key={s} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85">
              {s}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
