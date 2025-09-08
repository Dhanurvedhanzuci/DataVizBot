import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertDataFileSchema, insertVisualizationSchema, insertChatConversationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Data file routes
  app.get('/api/data-files', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const files = await storage.getDataFilesByUserId(userId);
      res.json(files);
    } catch (error) {
      console.error("Error fetching data files:", error);
      res.status(500).json({ message: "Failed to fetch data files" });
    }
  });

  app.post('/api/data-files', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const fileData = insertDataFileSchema.parse({ ...req.body, userId });
      const file = await storage.createDataFile(fileData);
      res.json(file);
    } catch (error) {
      console.error("Error creating data file:", error);
      res.status(500).json({ message: "Failed to create data file" });
    }
  });

  // Visualization routes
  app.get('/api/visualizations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const visualizations = await storage.getVisualizationsByUserId(userId);
      res.json(visualizations);
    } catch (error) {
      console.error("Error fetching visualizations:", error);
      res.status(500).json({ message: "Failed to fetch visualizations" });
    }
  });

  app.post('/api/visualizations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const vizData = insertVisualizationSchema.parse({ ...req.body, userId });
      const visualization = await storage.createVisualization(vizData);
      res.json(visualization);
    } catch (error) {
      console.error("Error creating visualization:", error);
      res.status(500).json({ message: "Failed to create visualization" });
    }
  });

  // Chat routes
  app.get('/api/chat-conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getChatConversationsByUserId(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching chat conversations:", error);
      res.status(500).json({ message: "Failed to fetch chat conversations" });
    }
  });

  app.post('/api/chat-conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const chatData = insertChatConversationSchema.parse({ ...req.body, userId });
      const conversation = await storage.createChatConversation(chatData);
      res.json(conversation);
    } catch (error) {
      console.error("Error creating chat conversation:", error);
      res.status(500).json({ message: "Failed to create chat conversation" });
    }
  });

  app.post('/api/chat/:id/message', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { message } = req.body;
      
      // Get existing conversation
      const conversations = await storage.getChatConversationsByUserId(req.user.claims.sub);
      const conversation = conversations.find(c => c.id === id);
      
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }

      // Add user message
      const messages = Array.isArray(conversation.messages) ? conversation.messages : [];
      messages.push({
        role: 'user',
        content: message,
        timestamp: new Date().toISOString()
      });

      // Simulate AI response (in production, integrate with OpenAI or similar)
      const aiResponse = generateAIResponse(message);
      messages.push({
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      });

      await storage.updateChatConversation(id, messages);
      res.json({ message: aiResponse });
    } catch (error) {
      console.error("Error sending chat message:", error);
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // Dashboard stats
  app.get('/api/dashboard/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getUserStats(userId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateAIResponse(message: string): string {
  // Simple response generation - in production, integrate with OpenAI
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('speaker') || lowerMessage.includes('activity')) {
    return "I can help you analyze speaker activity in your audio files. The analysis includes speaking time distribution, overlaps, and silence periods. Would you like me to generate a specific visualization?";
  }
  
  if (lowerMessage.includes('chart') || lowerMessage.includes('visualization')) {
    return "I can create various visualizations for your data including bar charts, line graphs, pie charts, and custom dashboards. What type of data would you like to visualize?";
  }
  
  if (lowerMessage.includes('upload') || lowerMessage.includes('file')) {
    return "You can upload audio, video, and CSV files for analysis. I'll process them and extract insights like speaker patterns, sentiment analysis, and data trends. What type of file are you working with?";
  }
  
  return "I'm your data analysis assistant! I can help you analyze uploaded files, create visualizations, and answer questions about your data. What would you like to explore today?";
}
