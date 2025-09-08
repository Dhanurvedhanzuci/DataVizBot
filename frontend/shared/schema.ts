import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Data files uploaded by users
export const dataFiles = pgTable("data_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  fileName: text("file_name").notNull(),
  fileType: varchar("file_type").notNull(), // 'audio', 'video', 'csv', etc.
  filePath: text("file_path").notNull(),
  fileSize: integer("file_size").notNull(),
  duration: decimal("duration"), // in seconds for audio/video
  status: varchar("status").notNull().default('uploaded'), // 'uploaded', 'processing', 'completed', 'failed'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Analysis results for data files
export const analyses = pgTable("analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  dataFileId: varchar("data_file_id").notNull().references(() => dataFiles.id),
  analysisType: varchar("analysis_type").notNull(), // 'speaker_activity', 'sentiment', etc.
  results: jsonb("results").notNull(), // stores analysis data as JSON
  createdAt: timestamp("created_at").defaultNow(),
});

// Visualizations created from analyses
export const visualizations = pgTable("visualizations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  dataFileId: varchar("data_file_id").references(() => dataFiles.id),
  title: text("title").notNull(),
  description: text("description"),
  chartType: varchar("chart_type").notNull(), // 'doughnut', 'line', 'bar', etc.
  chartData: jsonb("chart_data").notNull(),
  isShared: boolean("is_shared").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Chat conversations with the AI assistant
export const chatConversations = pgTable("chat_conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  messages: jsonb("messages").notNull(), // array of {role, content, timestamp}
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Schema exports
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type InsertDataFile = typeof dataFiles.$inferInsert;
export type DataFile = typeof dataFiles.$inferSelect;

export type InsertAnalysis = typeof analyses.$inferInsert;
export type Analysis = typeof analyses.$inferSelect;

export type InsertVisualization = typeof visualizations.$inferInsert;
export type Visualization = typeof visualizations.$inferSelect;

export type InsertChatConversation = typeof chatConversations.$inferInsert;
export type ChatConversation = typeof chatConversations.$inferSelect;

// Validation schemas
export const insertDataFileSchema = createInsertSchema(dataFiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertVisualizationSchema = createInsertSchema(visualizations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertChatConversationSchema = createInsertSchema(chatConversations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
