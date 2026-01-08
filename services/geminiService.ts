import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UrbanAnalysisResult } from "../types";

const ANALYSIS_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    greenCoverPercentage: {
      type: Type.NUMBER,
      description: "Estimated percentage of visible green cover (trees, shrubs, grass) in the image. Range 0-100.",
    },
    thermalAbsorptionRisk: {
      type: Type.OBJECT,
      properties: {
        level: {
          type: Type.STRING,
          enum: ["Low", "Medium", "High", "Critical"],
          description: "The level of risk for urban heat island effect.",
        },
        description: {
          type: Type.STRING,
          description: "A brief explanation of why the risk is at this level based on material analysis (concrete, asphalt vs nature).",
        },
        contributingFactors: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of visual elements contributing to heat retention (e.g., 'Exposed asphalt road', 'Lack of canopy').",
        },
      },
      required: ["level", "description", "contributingFactors"],
    },
    infrastructureGaps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of identified broken infrastructure, blocked drainage, poor pedestrian paths, or unstructured cabling.",
    },
    eeeIntervention: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: "Name of the EEE (Electrical/Electronic Engineering) or Tech-based intervention." },
        description: { type: Type.STRING, description: "Detailed description of the intervention (e.g., Solar-powered misting fans, IoT drainage sensors)." },
        expectedImpact: { type: Type.STRING, description: "How this will improve the livability or resilience of the street." },
        implementationDifficulty: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
      },
      required: ["title", "description", "expectedImpact", "implementationDifficulty"],
    },
    locationContext: {
      type: Type.STRING,
      description: "Brief inference of the location context if identifiable (e.g., 'Dense urban commercial street in India').",
    },
  },
  required: ["greenCoverPercentage", "thermalAbsorptionRisk", "infrastructureGaps", "eeeIntervention"],
};

export const analyzeUrbanImage = async (base64Image: string): Promise<UrbanAnalysisResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    // Using gemini-3-flash-preview for multimodal analysis (Image + Text -> JSON)
    // gemini-2.5-flash-image is for image generation and doesn't support JSON mode.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", 
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: "image/jpeg",
            },
          },
          {
            text: `Act as an Urban Planning AI. Analyze this image of a street (potentially Salt Lake, Kolkata or similar urban environments). 
            Identify: 
            1. Percentage of green cover.
            2. Thermal absorption risk (concrete vs. trees).
            3. Infrastructure gaps (broken pavements/blocked drainage/cabling). 
            Suggest a specific EEE-based (Electrical/Electronic/Ecological Tech) intervention (e.g., Solar-powered misting fans or sensor-based irrigation).
            Be critical and precise.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
        temperature: 0.4,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text from Gemini");
    }

    return JSON.parse(text) as UrbanAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

export const urlToBase64 = async (url: string): Promise<string> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g., "data:image/jpeg;base64,")
      const base64Content = base64String.split(",")[1];
      resolve(base64Content);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};