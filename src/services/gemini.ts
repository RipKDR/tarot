import { GoogleGenerativeAI } from "@google/generative-ai";
import { READING_PROMPT } from "@/data/prompts";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error("Missing VITE_GEMINI_API_KEY");
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export interface InterpretationParams {
  spreadType: string;
  userQuestion: string;
  cardsWithPositions: string;
  contextBlock: string;
}

export async function generateInterpretation(params: InterpretationParams): Promise<string> {
  try {
    const prompt = READING_PROMPT
      .replace('{spreadType}', params.spreadType)
      .replace('{userQuestion}', params.userQuestion || "General guidance")
      .replace('{cardsWithPositions}', params.cardsWithPositions)
      .replace('{contextBlock}', params.contextBlock);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error generating interpretation:", error);
    return "The mists are thick today. I cannot see clearly at this moment. (Error connecting to the oracle)";
  }
}
