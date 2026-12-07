import { pgTable, text, serial, timestamp, index } from "drizzle-orm/pg-core";

export const memoriesTable = pgTable(
  "memories",
  {
    id: serial("id").primaryKey(),
    checkpointId: text("checkpoint_id").notNull(),
    author: text("author").notNull().default("Munnu"),
    text: text("text").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("memories_checkpoint_idx").on(t.checkpointId)],
);

export type Memory = typeof memoriesTable.$inferSelect;
export type InsertMemory = typeof memoriesTable.$inferInsert;
