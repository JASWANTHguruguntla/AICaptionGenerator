import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { insertCaptionSchema } from "@shared/schema";
import { GoogleGenAI } from "@google/genai";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Using Gemini AI - following blueprint:javascript_gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate caption from image
  app.post("/api/generate-caption", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image provided" });
      }

      // Convert buffer to base64
      const base64Image = req.file.buffer.toString("base64");
      const mimeType = req.file.mimetype;

      // Analyze image with Gemini Vision
      const analysisContents = [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
        "Analyze this image and describe its core aesthetic, emotion, mood, key visual elements, and any activities or subjects visible. Be specific and vivid but concise.",
      ];

      const analysisResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: analysisContents,
      });

      const imageAnalysis = analysisResponse.text;

      // Generate Instagram caption
      const systemPrompt = `You are a creative social media strategist specializing in Instagram content. Create engaging captions that stop the scroll and inspire engagement. 

Your captions should:
- Start with a compelling hook (first line that grabs attention)
- Include 1-3 sentences of vivid storytelling with sensory language
- End with a direct Call to Action (CTA) like "Double-tap if you agree!" or "Tag someone who needs this!"
- Include 2-4 relevant emojis naturally throughout
- Use an authentic, relatable tone
- Only reference what's clearly visible in the image

Format:
Caption text here with emojis

---HASHTAGS---
#Broad #Tags #Specific #Community (10-15 total hashtags)`;

      const captionResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        config: {
          systemInstruction: systemPrompt,
        },
        contents: `Based on this image analysis, create an Instagram caption:\n\n${imageAnalysis}`,
      });

      const fullResponse = captionResponse.text || "";
      const [captionText, hashtagsPart] = fullResponse.split("---HASHTAGS---");

      res.json({
        caption: captionText.trim(),
        hashtags: hashtagsPart?.trim() || "",
      });
    } catch (error: any) {
      console.error("Error generating caption:", error);
      res.status(500).json({ 
        error: error?.message || "Failed to generate caption" 
      });
    }
  });

  // Get all captions
  app.get("/api/captions", async (_req, res) => {
    try {
      const captions = await storage.getAllCaptions();
      res.json(captions);
    } catch (error) {
      console.error("Error fetching captions:", error);
      res.status(500).json({ error: "Failed to fetch captions" });
    }
  });

  // Save caption
  app.post("/api/captions", async (req, res) => {
    try {
      const validated = insertCaptionSchema.parse(req.body);
      const caption = await storage.createCaption(validated);
      res.json(caption);
    } catch (error) {
      console.error("Error saving caption:", error);
      res.status(400).json({ error: "Failed to save caption" });
    }
  });

  // Delete caption
  app.delete("/api/captions/:id", async (req, res) => {
    try {
      await storage.deleteCaption(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting caption:", error);
      res.status(500).json({ error: "Failed to delete caption" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
