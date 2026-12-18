import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { tasks } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { parseTaskInput, reconcile } from "@/lib/tasks";
import { toDTO } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await db
    .select()
    .from(tasks)
    .where(eq(tasks.userId, user.id))
    .orderBy(desc(tasks.createdAt));
  return Response.json({ tasks: rows.map(toDTO) });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = parseTaskInput(await req.json().catch(() => null), false);
  if (!parsed.ok) return Response.json({ error: parsed.error }, { status: 400 });

  const { status, progress, completedAt } = reconcile(parsed.data);
  const [row] = await db
    .insert(tasks)
    .values({
      userId: user.id,
      title: parsed.data.title!,
      description: parsed.data.description ?? "",
      category: parsed.data.category ?? "General",
      priority: parsed.data.priority ?? "medium",
      dueDate: parsed.data.dueDate ?? null,
      status,
      progress,
      completedAt,
    })
    .returning();
  return Response.json({ task: toDTO(row) }, { status: 201 });
}
