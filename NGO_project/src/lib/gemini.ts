import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from "../types";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is not defined. AI features will be unavailable.");
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY || "" });

export async function analyzeNeed(description: string): Promise<AIAnalysisResult> {
  if (!GEMINI_API_KEY) {
    throw new Error("AI analysis is unavailable (missing API key)");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: description,
      config: {
        systemInstruction: `You are a crisis classifier for NGOs. Analyze the user's description of a community need and extract relevant details. 
        Assign a priority score from 1 to 10 based on urgency (medical and life-threatening is 10, general logistics is lower).
        Suggest 3 specific skills needed from volunteers.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            urgency: {
              type: Type.STRING,
              description: "HIGH, MEDIUM, or LOW",
              enum: ["HIGH", "MEDIUM", "LOW"]
            },
            category: {
              type: Type.STRING,
              description: "Food, Health, Education, Shelter, or Transport",
              enum: ["Food", "Health", "Education", "Shelter", "Transport"]
            },
            volunteers_needed: {
              type: Type.INTEGER,
              description: "Estimated number of volunteers required"
            },
            priority_score: {
              type: Type.INTEGER,
              description: "Score from 1 to 10"
            },
            summary: {
              type: Type.STRING,
              description: "A one-line summary of the need"
            },
            suggested_skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 suggested skills"
            }
          },
          required: ["urgency", "category", "volunteers_needed", "priority_score", "summary", "suggested_skills"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    return JSON.parse(text) as AIAnalysisResult;
  } catch (error) {
    console.error("Gemini AI error:", error);
    throw error;
  }
}
