"use client";

import { useState, type FormEvent } from "react";
import { PRIORITIES, type Priority, type TaskDTO } from "@/lib/tasks";

export type TaskFormValues = {
  title: string;
  description: string;
  category: string;
  priority: Priority;
  progress: number;
  dueDate: string | null; // ISO
};

const CATEGORIES = ["General", "Work", "Study", "Personal", "Health", "Finance", "Project"];

const PRIORITY_STYLE: Record<Priority, string> = {
  low: "border-cyan-glow/50 bg-cyan-glow/15 text-cyan-glow",
  medium: "border-amber-glow/50 bg-amber-glow/15 text-amber-glow",
  high: "border-coral/50 bg-coral/15 text-coral",
  urgent: "border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-300",
};

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function TaskModal({
  task,
  onClose,
  onSave,
}: {
  task: TaskDTO | null;
  onClose: () => void;
  onSave: (values: TaskFormValues) => Promise<string | null>;
}) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [category, setCategory] = useState(task?.category ?? "General");
  const [priority, setPriority] = useState<Priority>(task?.priority ?? "medium");
  const [progress, setProgress] = useState(task?.progress ?? 0);
  const [due, setDue] = useState(toLocalInput(task?.dueDate ?? null));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const err = await onSave({
      title,
      description,
      category: category.trim() || "General",
      priority,
      progress,
      dueDate: due ? new Date(due).toISOString() : null,
    });
    if (err) {
      setError(err);
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink-950/80 p-4 backdrop-blur-md"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form onSubmit={submit} className="glass rise relative my-8 w-full max-w-xl rounded-3xl bg-ink-900/90 p-7">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold">{task ? "Edit task" : "New task"}</h2>
            <p className="mt-1 text-sm text-white/55">{task ? "Fine-tune the details." : "What do you want to get done?"}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-lg hover:bg-white/20">
            ✕
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="label" htmlFor="t-title">Title</label>
            <input id="t-title" className="field" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Finish the API integration" required maxLength={140} autoFocus />
          </div>
          <div>
            <label className="label" htmlFor="t-desc">Description</label>
            <textarea id="t-desc" className="field min-h-24 resize-y" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Add notes, links or acceptance criteria…" maxLength={2000} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="t-cat">Category</label>
              <input id="t-cat" list="cats" className="field" value={category} onChange={(e) => setCategory(e.target.value)} maxLength={30} />
              <datalist id="cats">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
            </div>
            <div>
              <label className="label" htmlFor="t-due">Deadline</label>
              <input id="t-due" type="datetime-local" className="field" value={due} onChange={(e) => setDue(e.target.value)} />
            </div>
          </div>

          <div>
            <span className="label">Priority</span>
            <div className="grid grid-cols-4 gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`rounded-xl border px-2 py-2 text-xs font-bold capitalize transition ${
                    priority === p ? PRIORITY_STYLE[p] + " scale-[1.04] shadow-lg" : "border-white/10 bg-white/5 text-white/55 hover:bg-white/10"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="label !mb-0">Progress</span>
              <span className="text-sm font-extrabold text-amber-glow">{progress}%</span>
            </div>
            <input type="range" min={0} max={100} step={5} value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="slider" />
          </div>
        </div>

        {error && <p role="alert" className="mt-5 rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-[#ffb3c6]">{error}</p>}

        <div className="mt-7 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
          <button type="submit" disabled={saving} className="btn btn-primary">{saving ? "Saving…" : task ? "Save changes" : "Create task"}</button>
        </div>
      </form>
    </div>
  );
}
