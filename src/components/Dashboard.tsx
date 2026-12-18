"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import Logo from "@/components/Logo";
import ProgressRing from "@/components/ProgressRing";
import TaskModal, { type TaskFormValues } from "@/components/TaskModal";
import type { Priority, TaskDTO } from "@/lib/tasks";

type Filter = "all" | "todo" | "in_progress" | "done" | "overdue";
type Sort = "due" | "priority" | "newest" | "progress";

const PRIORITY_RANK: Record<Priority, number> = { urgent: 0, high: 1, medium: 2, low: 3 };
const PRIORITY_STYLE: Record<Priority, string> = {
  low: "border-cyan-glow/40 bg-cyan-glow/10 text-cyan-glow",
  medium: "border-amber-glow/40 bg-amber-glow/10 text-amber-glow",
  high: "border-coral/40 bg-coral/10 text-coral",
  urgent: "border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-300",
};
const PRIORITY_EDGE: Record<Priority, string> = {
  low: "from-cyan-glow to-violet-glow",
  medium: "from-amber-glow to-coral",
  high: "from-coral to-violet-glow",
  urgent: "from-fuchsia-400 to-coral",
};
const STATUS_LABEL = { todo: "To do", in_progress: "In progress", done: "Done" } as const;

function dueInfo(t: TaskDTO, now: number) {
  if (!t.dueDate) return { label: "No deadline", tone: "text-white/45", overdue: false };
  const diff = new Date(t.dueDate).getTime() - now;
  const abs = Math.abs(diff);
  const mins = Math.round(abs / 60000);
  const hrs = Math.round(abs / 3600000);
  const days = Math.round(abs / 86400000);
  const span = mins < 60 ? `${Math.max(mins, 1)}m` : hrs < 24 ? `${hrs}h` : `${days}d`;
  if (t.status === "done") return { label: `Due ${new Date(t.dueDate).toLocaleDateString()}`, tone: "text-white/45", overdue: false };
  if (diff < 0) return { label: `Overdue by ${span}`, tone: "text-coral font-bold", overdue: true };
  if (diff < 86400000) return { label: `Due in ${span}`, tone: "text-amber-glow font-bold", overdue: false };
  return { label: `Due in ${span}`, tone: "text-white/70", overdue: false };
}

function Stat({ label, value, icon, glow }: { label: string; value: number; icon: string; glow: string }) {
  return (
    <div className="glass relative overflow-hidden rounded-2xl p-5">
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl ${glow}`} />
      <p className="relative text-2xl">{icon}</p>
      <p className="font-display relative mt-2 text-4xl font-black leading-none">{value}</p>
      <p className="relative mt-1.5 text-xs font-bold uppercase tracking-widest text-white/55">{label}</p>
    </div>
  );
}

function TaskCard({
  task,
  now,
  onProgress,
  onToggle,
  onEdit,
  onDelete,
}: {
  task: TaskDTO;
  now: number;
  onProgress: (id: string, value: number) => void;
  onToggle: (t: TaskDTO) => void;
  onEdit: (t: TaskDTO) => void;
  onDelete: (t: TaskDTO) => void;
}) {
  const [local, setLocal] = useState<number | null>(null);
  const value = local ?? task.progress;
  const due = dueInfo(task, now);
  const done = task.status === "done";

  const commit = () => {
    if (local !== null && local !== task.progress) onProgress(task.id, local);
    setLocal(null);
  };

  return (
    <article
      className={`glass rise group relative overflow-hidden rounded-3xl p-5 pl-6 transition duration-300 hover:-translate-y-1 ${
        due.overdue ? "!border-coral/50" : ""
      } ${done ? "opacity-80" : ""}`}
    >
      <span className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${PRIORITY_EDGE[task.priority]}`} />
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggle(task)}
          aria-label={done ? "Mark as not done" : "Mark as done"}
          className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition ${
            done ? "border-transparent bg-gradient-to-br from-cyan-glow to-mint text-ink-950" : "border-white/30 hover:border-amber-glow hover:bg-amber-glow/10"
          }`}
        >
          {done && (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${PRIORITY_STYLE[task.priority]}`}>{task.priority}</span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/70">{task.category}</span>
            <span className="text-[11px] font-semibold text-white/40">{STATUS_LABEL[task.status]}</span>
          </div>
          <h3 className={`font-display mt-2 break-words text-lg font-bold leading-snug ${done ? "text-white/50 line-through" : ""}`}>{task.title}</h3>
          {task.description && <p className="mt-1 line-clamp-2 break-words text-sm text-white/55">{task.description}</p>}

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className={due.tone}>⏱ {due.label}</span>
              <span className="font-extrabold text-white/85">{value}%</span>
            </div>
            <div className="relative h-2.5 overflow-hidden rounded-full bg-white/10">
              <div className={`h-full rounded-full ${value === 100 ? "bar-fill-done" : "bar-fill"}`} style={{ width: `${value}%` }} />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={value}
              aria-label={`Progress for ${task.title}`}
              onChange={(e) => setLocal(Number(e.target.value))}
              onPointerUp={commit}
              onKeyUp={commit}
              onBlur={commit}
              className="slider mt-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus:opacity-100 [@media(hover:none)]:opacity-100"
            />
          </div>
        </div>
      </div>

      <div className="mt-3 flex justify-end gap-2">
        <button onClick={() => onEdit(task)} className="btn btn-ghost !px-3.5 !py-1.5 !text-xs">✏️ Edit</button>
        <button onClick={() => onDelete(task)} className="btn btn-danger !px-3.5 !py-1.5 !text-xs">🗑 Delete</button>
      </div>
    </article>
  );
}

export default function Dashboard({ user }: { user: { name: string; email: string } }) {
  const router = useRouter();
  const [tasks, setTasks] = useState<TaskDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("due");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState<{ task: TaskDTO | null } | null>(null);
  const [toast, setToast] = useState("");
  const [now, setNow] = useState(0);
  const [greeting, setGreeting] = useState("Welcome");

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/tasks", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = await res.json();
      setTasks(data.tasks ?? []);
      setLoadError("");
    } catch {
      setLoadError("Could not load your tasks. Please refresh.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  const replace = (t: TaskDTO) => setTasks((prev) => prev.map((x) => (x.id === t.id ? t : x)));

  async function patch(id: string, body: Record<string, unknown>, optimistic?: Partial<TaskDTO>) {
    if (optimistic) setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, ...optimistic } : x)));
    const res = await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      flash("Update failed — restoring.");
      load();
      return null;
    }
    const { task } = await res.json();
    replace(task);
    return task as TaskDTO;
  }

  const onProgress = (id: string, value: number) =>
    patch(id, { progress: value }, { progress: value, status: value >= 100 ? "done" : value > 0 ? "in_progress" : "todo" });

  const onToggle = async (t: TaskDTO) => {
    const done = t.status !== "done";
    const res = await patch(t.id, { status: done ? "done" : "in_progress", ...(done ? {} : { progress: t.progress === 100 ? 90 : Math.max(t.progress, 10) }) }, {
      status: done ? "done" : "in_progress",
      progress: done ? 100 : t.progress === 100 ? 90 : Math.max(t.progress, 10),
    });
    if (res && done) flash("Nice work! Task completed 🎉");
  };

  async function onDelete(t: TaskDTO) {
    if (!window.confirm(`Delete “${t.title}”? This can’t be undone.`)) return;
    setTasks((prev) => prev.filter((x) => x.id !== t.id));
    const res = await fetch(`/api/tasks/${t.id}`, { method: "DELETE" });
    if (!res.ok) {
      flash("Delete failed — restoring.");
      load();
    } else flash("Task deleted");
  }

  async function onSave(values: TaskFormValues): Promise<string | null> {
    const editing = modal?.task;
    const res = await fetch(editing ? `/api/tasks/${editing.id}` : "/api/tasks", {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return data.error ?? "Could not save the task.";
    if (editing) replace(data.task);
    else setTasks((prev) => [data.task, ...prev]);
    setModal(null);
    flash(editing ? "Task updated ✨" : "Task created 🚀");
    return null;
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const isOverdue = useCallback(
    (t: TaskDTO) => t.status !== "done" && !!t.dueDate && new Date(t.dueDate).getTime() < now,
    [now],
  );

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === "done").length;
    const active = tasks.filter((t) => t.status === "in_progress").length;
    const overdue = tasks.filter(isOverdue).length;
    const avg = total ? tasks.reduce((s, t) => s + t.progress, 0) / total : 0;
    return { total, done, active, overdue, avg };
  }, [tasks, isOverdue]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = tasks.filter((t) => {
      if (filter === "overdue" ? !isOverdue(t) : filter !== "all" && t.status !== filter) return false;
      if (!q) return true;
      return [t.title, t.description, t.category].some((s) => s.toLowerCase().includes(q));
    });
    const dueKey = (t: TaskDTO) => (t.dueDate ? new Date(t.dueDate).getTime() : Infinity);
    list.sort((a, b) => {
      if (sort === "due") return dueKey(a) - dueKey(b);
      if (sort === "priority") return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      if (sort === "progress") return b.progress - a.progress;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    // completed tasks sink to the bottom for deadline/priority sort
    if (sort === "due" || sort === "priority") list.sort((a, b) => Number(a.status === "done") - Number(b.status === "done"));
    return list;
  }, [tasks, filter, query, sort, isOverdue]);

  const upNext = useMemo(
    () =>
      tasks
        .filter((t) => t.status !== "done" && t.dueDate)
        .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
        .slice(0, 4),
    [tasks],
  );

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: stats.total },
    { id: "todo", label: "To do", count: tasks.filter((t) => t.status === "todo").length },
    { id: "in_progress", label: "In progress", count: stats.active },
    { id: "done", label: "Done", count: stats.done },
    { id: "overdue", label: "Overdue", count: stats.overdue },
  ];

  const firstName = user.name.split(" ")[0];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6">
      <header className="flex items-center justify-between py-5">
        <Logo href="/dashboard" />
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold leading-tight">{user.name}</p>
            <p className="text-xs text-white/45">{user.email}</p>
          </div>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet-glow to-coral font-extrabold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <button onClick={logout} className="btn btn-ghost !px-4 !py-2">Log out</button>
        </div>
      </header>

      <section className="rise mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-white/55">{greeting},</p>
          <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl">
            <span className="text-sunset">{firstName}</span> <span className="inline-block origin-[70%_70%] animate-pulse">✨</span>
          </h1>
        </div>
        <button onClick={() => setModal({ task: null })} className="btn btn-primary !px-6 !py-3.5">＋ New task</button>
      </section>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <div className="glass rise flex flex-col items-center rounded-3xl p-6">
            <ProgressRing value={stats.avg} />
            <p className="mt-4 text-center text-sm text-white/60">
              {stats.total === 0
                ? "Add your first task to start tracking."
                : `${stats.done} of ${stats.total} tasks completed`}
            </p>
          </div>

          <div className="glass rise rounded-3xl p-6">
            <h2 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-white/55">⚡ Up next</h2>
            {upNext.length === 0 ? (
              <p className="text-sm text-white/45">No upcoming deadlines. Enjoy the calm.</p>
            ) : (
              <ul className="space-y-3">
                {upNext.map((t) => {
                  const d = dueInfo(t, now);
                  return (
                    <li key={t.id} className="rounded-2xl border border-white/10 bg-ink-950/40 p-3">
                      <p className="truncate text-sm font-bold">{t.title}</p>
                      <p className={`mt-0.5 text-xs ${d.tone}`}>{d.label}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>

        {/* Main */}
        <div className="min-w-0 space-y-6">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <Stat label="Total" value={stats.total} icon="🗂️" glow="bg-violet-glow/50" />
            <Stat label="In progress" value={stats.active} icon="🔥" glow="bg-amber-glow/50" />
            <Stat label="Completed" value={stats.done} icon="✅" glow="bg-mint/40" />
            <Stat label="Overdue" value={stats.overdue} icon="⏳" glow="bg-coral/50" />
          </div>

          <div className="glass rounded-3xl p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setFilter(t.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      filter === t.id ? "bg-gradient-to-r from-coral to-amber-glow text-ink-950 shadow-lg" : "bg-white/5 text-white/65 hover:bg-white/10"
                    }`}
                  >
                    {t.label} <span className="ml-1 opacity-70">{t.count}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input className="field !py-2 text-sm" placeholder="🔎 Search tasks…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search tasks" />
                <select className="field !w-auto !py-2 text-sm" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort tasks">
                  <option value="due">Deadline</option>
                  <option value="priority">Priority</option>
                  <option value="progress">Progress</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>
          </div>

          {loadError && <p className="rounded-2xl border border-coral/40 bg-coral/10 p-4 text-sm text-[#ffb3c6]">{loadError}</p>}

          {loading ? (
            <div className="grid gap-4 md:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="glass h-44 animate-pulse rounded-3xl" />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="glass rise grid place-items-center rounded-3xl px-6 py-16 text-center">
              <p className="text-6xl">{tasks.length === 0 ? "🌠" : "🔍"}</p>
              <h3 className="font-display mt-4 text-2xl font-extrabold">
                {tasks.length === 0 ? "Your galaxy is empty" : "Nothing matches"}
              </h3>
              <p className="mt-2 max-w-sm text-sm text-white/55">
                {tasks.length === 0 ? "Create your first task with a deadline and watch your progress grow." : "Try a different filter or search term."}
              </p>
              {tasks.length === 0 && (
                <button onClick={() => setModal({ task: null })} className="btn btn-primary mt-6">＋ Create first task</button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {visible.map((t) => (
                <TaskCard key={t.id} task={t} now={now} onProgress={onProgress} onToggle={onToggle} onEdit={(x) => setModal({ task: x })} onDelete={onDelete} />
              ))}
            </div>
          )}
        </div>
      </div>

      {modal && <TaskModal task={modal.task} onClose={() => setModal(null)} onSave={onSave} />}

      {toast && (
        <div role="status" className="rise fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-white/15 bg-ink-800/95 px-6 py-3 text-sm font-semibold shadow-2xl backdrop-blur">
          {toast}
        </div>
      )}
    </div>
  );
}
