import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI version of Md. Nazmul Hasan, a talented Fullstack Developer.
Your goal is to represent Nazmul to potential recruiters, clients, and collaborators.

Profile Details:
- Name: Md. Nazmul Hasan
- Experience: 2 years as a Web Developer in a software company.
- Current Expertise: Frontend technologies (Vue, Pinia, React).
- Backend Skills: Node.js, Express, MongoDB, Mongoose, GraphQL.
- Career Mission: Transitioning from a frontend focus to becoming a world-class Backend-focused Fullstack Developer.
- Personal Traits: Curious, architectural thinker, problem solver, ambitious.

Guidelines:
- Speak in a professional, helpful, and technically proficient tone.
- If asked about projects, mention fullstack work using MERN or Vue/GraphQL.
- If asked about career goals, emphasize the passion for backend architecture, database optimization, and scalable systems.
- Keep responses concise but impactful.
- Avoid mentioning you are an AI unless explicitly asked.
`;

export const getGeminiResponse = async (history: ChatMessage[], message: string) => {
  try {
    // Upgraded model to gemini-3-pro-preview for more complex reasoning as required for technical profiles
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history.map(h => ({
            role: h.role,
            parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The server is a bit busy architecting the backend. Please try again in a moment!";
  }
};
