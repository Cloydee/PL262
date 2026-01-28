
import { GoogleGenAI } from "@google/genai";
import { Delegation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSportsCommentary = async (data: Delegation[]) => {
  const standings = data.map(d => `${d.name}: G${d.gold} S${d.silver} B${d.bronze}`).join('\n');
  
  const prompt = `
    You are a professional sports commentator for "Palarong Panlalawigan 2026". 
    Based on the following medal standings, provide a short, exciting, and professional analysis of the current state of the games.
    Highlight the leader and mention one "dark horse" unit.
    
    Current Standings:
    ${standings}
    
    Keep the response concise (approx 100 words).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating commentary:", error);
    return "The competition is heating up! Units are battling fiercely across all sporting events. Stay tuned for more updates.";
  }
};
