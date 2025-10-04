import { GoogleGenerativeAI } from "@google/generative-ai";

const MODEL_NAME = "gemini-2.5-pro";
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

async function runChat(prompt) {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const generationConfig = {
      temperature: 0.9,
      topK: 1,
      topP: 1,
      maxOutputTokens: 2048,
    };

    const result = await model.generateContent(prompt, generationConfig);
    console.log("✅ Gemini response:", result.response.text());
    return result.response.text();
  } catch (error) {
    console.error("❌ Gemini API error:", error);
    return "Error: cannot get response";
  }
}

export default runChat;
