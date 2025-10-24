import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const captions = pgTable("captions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  imageUrl: text("image_url").notNull(),
  captionText: text("caption_text").notNull(),
  hashtags: text("hashtags").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCaptionSchema = createInsertSchema(captions).omit({
  id: true,
  createdAt: true,
});

export type InsertCaption = z.infer<typeof insertCaptionSchema>;
export type Caption = typeof captions.$inferSelect;
