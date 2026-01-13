import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeCreditReport = async (
  textInput: string,
  files: File[]
): Promise<string> => {
  const ai = getClient();

  const parts: any[] = [];

  // Add text input if present
  if (textInput.trim()) {
    parts.push({ text: textInput });
  }

  // Process files (images)
  for (const file of files) {
    const base64Data = await fileToBase64(file);
    // Remove the data URL prefix (e.g., "data:image/png;base64,")
    const base64Content = base64Data.split(',')[1];
    
    parts.push({
      inlineData: {
        mimeType: file.type,
        data: base64Content,
      },
    });
  }

  if (parts.length === 0) {
    throw new Error("Please provide text details or upload an image of your credit report.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Best for complex reasoning and multimodal analysis
      contents: {
        role: "user",
        parts: parts
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2, // Low temperature for factual, professional advice
        maxOutputTokens: 8192,
      },
    });

    return response.text || "No analysis could be generated. Please try again with more details.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze the credit report. Please try again.");
  }
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};
