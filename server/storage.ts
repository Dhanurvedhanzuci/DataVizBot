import {
  users,
  dataFiles,
  analyses,
  visualizations,
  chatConversations,
  type User,
  type UpsertUser,
  type DataFile,
  type InsertDataFile,
  type Analysis,
  type InsertAnalysis,
  type Visualization,
  type InsertVisualization,
  type ChatConversation,
  type InsertChatConversation,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Data file operations
  createDataFile(dataFile: InsertDataFile): Promise<DataFile>;
  getDataFilesByUserId(userId: string): Promise<DataFile[]>;
  getDataFile(id: string): Promise<DataFile | undefined>;
  updateDataFileStatus(id: string, status: string): Promise<void>;
  
  // Analysis operations
  createAnalysis(analysis: InsertAnalysis): Promise<Analysis>;
  getAnalysesByDataFileId(dataFileId: string): Promise<Analysis[]>;
  
  // Visualization operations
  createVisualization(visualization: InsertVisualization): Promise<Visualization>;
  getVisualizationsByUserId(userId: string): Promise<Visualization[]>;
  updateVisualization(id: string, updates: Partial<InsertVisualization>): Promise<void>;
  
  // Chat operations
  createChatConversation(conversation: InsertChatConversation): Promise<ChatConversation>;
  getChatConversationsByUserId(userId: string): Promise<ChatConversation[]>;
  updateChatConversation(id: string, messages: any[]): Promise<void>;
  
  // Dashboard stats
  getUserStats(userId: string): Promise<{
    totalUploads: number;
    totalVisualizations: number;
    totalShares: number;
    dataProcessed: string;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Data file operations
  async createDataFile(dataFile: InsertDataFile): Promise<DataFile> {
    const [file] = await db.insert(dataFiles).values(dataFile).returning();
    return file;
  }

  async getDataFilesByUserId(userId: string): Promise<DataFile[]> {
    return await db
      .select()
      .from(dataFiles)
      .where(eq(dataFiles.userId, userId))
      .orderBy(desc(dataFiles.createdAt));
  }

  async getDataFile(id: string): Promise<DataFile | undefined> {
    const [file] = await db.select().from(dataFiles).where(eq(dataFiles.id, id));
    return file;
  }

  async updateDataFileStatus(id: string, status: string): Promise<void> {
    await db
      .update(dataFiles)
      .set({ status, updatedAt: new Date() })
      .where(eq(dataFiles.id, id));
  }

  // Analysis operations
  async createAnalysis(analysis: InsertAnalysis): Promise<Analysis> {
    const [result] = await db.insert(analyses).values(analysis).returning();
    return result;
  }

  async getAnalysesByDataFileId(dataFileId: string): Promise<Analysis[]> {
    return await db
      .select()
      .from(analyses)
      .where(eq(analyses.dataFileId, dataFileId))
      .orderBy(desc(analyses.createdAt));
  }

  // Visualization operations
  async createVisualization(visualization: InsertVisualization): Promise<Visualization> {
    const [viz] = await db.insert(visualizations).values(visualization).returning();
    return viz;
  }

  async getVisualizationsByUserId(userId: string): Promise<Visualization[]> {
    return await db
      .select()
      .from(visualizations)
      .where(eq(visualizations.userId, userId))
      .orderBy(desc(visualizations.createdAt));
  }

  async updateVisualization(id: string, updates: Partial<InsertVisualization>): Promise<void> {
    await db
      .update(visualizations)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(visualizations.id, id));
  }

  // Chat operations
  async createChatConversation(conversation: InsertChatConversation): Promise<ChatConversation> {
    const [chat] = await db.insert(chatConversations).values(conversation).returning();
    return chat;
  }

  async getChatConversationsByUserId(userId: string): Promise<ChatConversation[]> {
    return await db
      .select()
      .from(chatConversations)
      .where(eq(chatConversations.userId, userId))
      .orderBy(desc(chatConversations.updatedAt));
  }

  async updateChatConversation(id: string, messages: any[]): Promise<void> {
    await db
      .update(chatConversations)
      .set({ messages, updatedAt: new Date() })
      .where(eq(chatConversations.id, id));
  }

  // Dashboard stats
  async getUserStats(userId: string): Promise<{
    totalUploads: number;
    totalVisualizations: number;
    totalShares: number;
    dataProcessed: string;
  }> {
    const files = await db.select().from(dataFiles).where(eq(dataFiles.userId, userId));
    const vizs = await db.select().from(visualizations).where(eq(visualizations.userId, userId));
    const sharedVizs = await db
      .select()
      .from(visualizations)
      .where(and(eq(visualizations.userId, userId), eq(visualizations.isShared, true)));

    const totalSize = files.reduce((sum, file) => sum + (file.fileSize || 0), 0);
    const dataProcessed = totalSize > 1000000000 
      ? `${(totalSize / 1000000000).toFixed(1)}GB`
      : `${(totalSize / 1000000).toFixed(0)}MB`;

    return {
      totalUploads: files.length,
      totalVisualizations: vizs.length,
      totalShares: sharedVizs.length,
      dataProcessed,
    };
  }
}

export const storage = new DatabaseStorage();
