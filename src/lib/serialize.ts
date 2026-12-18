import type { TaskRow } from "@/db/schema";
import type { Priority, Status, TaskDTO } from "@/lib/tasks";

export function toDTO(r: TaskRow): TaskDTO {
  return {
    id: r.id,
    title: r.title,
    description: r.description,
    category: r.category,
    priority: r.priority as Priority,
    status: r.status as Status,
    progress: r.progress,
    dueDate: r.dueDate ? r.dueDate.toISOString() : null,
    completedAt: r.completedAt ? r.completedAt.toISOString() : null,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}
