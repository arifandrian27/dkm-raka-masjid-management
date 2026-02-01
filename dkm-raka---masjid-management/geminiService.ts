
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const askGemini = async (prompt: string, useThinking: boolean = false): Promise<string> => {
  const ai = getAIClient();
  const config: any = {};
  
  if (useThinking) {
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config
    });
    return response.text || "Maaf, saya tidak dapat menghasilkan respon saat ini.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Terjadi kesalahan saat menghubungi asisten AI.";
  }
};

export const analyzeImage = async (imageBuffer: string, prompt: string): Promise<string> => {
  const ai = getAIClient();
  
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: imageBuffer.split(',')[1],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text || "Maaf, saya tidak dapat menganalisis gambar ini.";
  } catch (error) {
    console.error("Gemini Image Error:", error);
    return "Terjadi kesalahan saat menganalisis gambar.";
  }
};
