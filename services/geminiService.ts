
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("Gemini API key is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateExampleSentence = async (word: string): Promise<string> => {
  if (!API_KEY) {
    return "API key not configured. Please check your environment variables.";
  }
  try {
    const prompt = `Generate a single, clear, and concise example sentence using the word "${word}". The sentence should be easy to understand. Do not add any extra text, labels, or quotation marks around the sentence. Just return the sentence itself.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating example sentence:", error);
    return `Failed to generate sentence. Please try again. Error: ${error instanceof Error ? error.message : String(error)}`;
  }
};
