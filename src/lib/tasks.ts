export const PRIORITIES = ["low", "medium", "high", "urgent"] as const;
export const STATUSES = ["todo", "in_progress", "done"] as const;

export type Priority = (typeof PRIORITIES)[number];
export type Status = (typeof STATUSES)[number];

export type TaskDTO = {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  status: Status;
  progress: number;
  dueDate: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TaskInput = {
  title?: string;
  description?: string;
  category?: string;
  priority?: Priority;
  status?: Status;
  progress?: number;
  dueDate?: Date | null;
};

type Parsed = { ok: true; data: TaskInput } | { ok: false; error: string };

/** Validates a JSON body for creating (partial=false) or updating (partial=true) a task. */
export function parseTaskInput(body: unknown, partial: boolean): Parsed {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request body." };
  const b = body as Record<string, unknown>;
  const data: TaskInput = {};

  if (b.title !== undefined || !partial) {
    const title = typeof b.title === "string" ? b.title.trim() : "";
    if (title.length < 1 || title.length > 140) {
      return { ok: false, error: "Title is required (max 140 characters)." };
    }
    data.title = title;
  }
  if (b.description !== undefined) {
    if (typeof b.description !== "string" || b.description.length > 2000) {
      return { ok: false, error: "Description is too long (max 2000 characters)." };
    }
    data.description = b.description.trim();
  }
  if (b.category !== undefined) {
    const c = typeof b.category === "string" ? b.category.trim() : "";
    if (c.length < 1 || c.length > 30) return { ok: false, error: "Category must be 1–30 characters." };
    data.category = c;
  }
  if (b.priority !== undefined) {
    if (!PRIORITIES.includes(b.priority as Priority)) return { ok: false, error: "Invalid priority." };
    data.priority = b.priority as Priority;
  }
  if (b.status !== undefined) {
    if (!STATUSES.includes(b.status as Status)) return { ok: false, error: "Invalid status." };
    data.status = b.status as Status;
  }
  if (b.progress !== undefined) {
    const p = Number(b.progress);
    if (!Number.isFinite(p) || p < 0 || p > 100) return { ok: false, error: "Progress must be 0–100." };
    data.progress = Math.round(p);
  }
  if (b.dueDate !== undefined) {
    if (b.dueDate === null || b.dueDate === "") {
      data.dueDate = null;
    } else {
      const d = new Date(String(b.dueDate));
      if (Number.isNaN(d.getTime())) return { ok: false, error: "Invalid due date." };
      data.dueDate = d;
    }
  }
  return { ok: true, data };
}

/** Keeps status, progress and completedAt consistent with each other. */
export function reconcile(
  input: TaskInput,
  current?: { status: string; progress: number; completedAt: Date | null },
) {
  let status = (input.status ?? current?.status ?? "todo") as Status;
  let progress = input.progress ?? current?.progress ?? 0;

  if (input.status !== undefined && input.progress === undefined) {
    if (status === "done") progress = 100;
    else if (status === "todo") progress = 0;
    else if (progress === 0 || progress === 100) progress = progress === 100 ? 90 : 10;
  } else if (input.progress !== undefined) {
    if (progress >= 100) status = "done";
    else if (progress > 0) status = "in_progress";
    else status = "todo";
  }

  const completedAt = status === "done" ? (current?.completedAt ?? new Date()) : null;
  return { status, progress, completedAt };
}
