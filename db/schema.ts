import { sqliteTable, text, integer, primaryKey } from "drizzle-orm/sqlite-core";

export const viewerPreferences = sqliteTable("viewer_preferences", {
  userId: text("user_id").notNull(),
  key: text("key").notNull(),
  value: text("value").notNull(),
  updatedAt: integer("updated_at").notNull(),
}, table => [
  primaryKey({ columns: [table.userId, table.key] }),
]);

export const mediaItems = sqliteTable("media_items", {
 id:text("id").primaryKey().notNull(), userId:text("user_id").notNull(), title:text("title").notNull(),
 filename:text("filename").notNull(), mime:text("mime").notNull(), bytes:integer("bytes").notNull(),
 status:text("status").notNull(), caption:text("caption"), created:integer("created").notNull()
});
