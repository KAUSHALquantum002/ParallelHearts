import { Router, type IRouter } from "express";
import { desc, eq, sql } from "drizzle-orm";
import { db, memoriesTable } from "@workspace/db";
import {
  ListMemoriesQueryParams,
  CreateMemoryBody,
  DeleteMemoryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

function serialize(m: typeof memoriesTable.$inferSelect) {
  return { ...m, createdAt: m.createdAt.toISOString() };
}

router.get("/memories", async (req, res) => {
  const parsed = ListMemoriesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query" });
    return;
  }
  const { checkpointId } = parsed.data;
  const rows = await db
    .select()
    .from(memoriesTable)
    .where(checkpointId ? eq(memoriesTable.checkpointId, checkpointId) : undefined)
    .orderBy(desc(memoriesTable.createdAt));
  res.json(rows.map(serialize));
});

router.post("/memories", async (req, res) => {
  const parsed = CreateMemoryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid memory" });
    return;
  }
  const text = parsed.data.text.trim();
  if (!text) {
    res.status(400).json({ error: "Text is required" });
    return;
  }
  const author = parsed.data.author?.trim() || "Munnu";
  const [row] = await db
    .insert(memoriesTable)
    .values({ checkpointId: parsed.data.checkpointId, author, text })
    .returning();
  res.status(201).json(serialize(row!));
});

router.get("/memories/summary", async (_req, res) => {
  const rows = await db
    .select({
      checkpointId: memoriesTable.checkpointId,
      count: sql<number>`count(*)::int`,
    })
    .from(memoriesTable)
    .groupBy(memoriesTable.checkpointId);
  const total = rows.reduce((s, r) => s + r.count, 0);
  res.json({ total, byCheckpoint: rows });
});

router.delete("/memories/:id", async (req, res) => {
  const parsed = DeleteMemoryParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const deleted = await db
    .delete(memoriesTable)
    .where(eq(memoriesTable.id, parsed.data.id))
    .returning({ id: memoriesTable.id });
  if (deleted.length === 0) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.status(204).end();
});

export default router;
