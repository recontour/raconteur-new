"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");

// SHARED RULES for consistency
const SYSTEM_RULES = `
  RULES:
  1. Output STRICT JSON only. No markdown.
  2. "choices" array must have EXACTLY 2 options. No more, no less.
  3. Keep "narrative" brief (Max 400 chars).
  4. CONVERSATION MODE: If the characters are just exchanging lines and the scene hasn't changed, return an EMPTY STRING ("") for "narrative". 
     - Focus on the back-and-forth. 
     - Only write a narrative if a physical action occurs or the scene changes.
  5. Dialogue should be punchy and noir.
`;

export async function startGame(detective: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are the Game Master for a noir detective text adventure.
    User plays as: ${detective}.
    
    START THE STORY.
    If Sherlock: "The Hound of the Baskervilles" (Baker Street).
    If Poirot: "The Murder of Roger Ackroyd" (Fernly Park).

    Output JSON structure:
    {
      "narrative": "Setting the scene...",
      "dialogue": "First line of speech...",
      "speaker": "Character Name",
      "choices": [
        { "text": "Option A", "mood": "neutral" },
        { "text": "Option B", "mood": "aggressive" }
      ]
    }
    
    ${SYSTEM_RULES}
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
}

export async function continueGame(history: any[], userChoice: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    CONTINUE THE STORY.
    
    Context History: ${JSON.stringify(history)}
    User just chose: "${userChoice}"
    
    Output next JSON step.
    REMEMBER: If it's just a reply, keep "narrative" empty!
    
    Structure:
    {
      "narrative": "Scene description (or empty string if just talking)",
      "dialogue": "NPC response",
      "speaker": "NPC Name",
      "choices": [
        { "text": "Option A", "mood": "neutral" },
        { "text": "Option B", "mood": "aggressive" }
      ]
    }

    ${SYSTEM_RULES}
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
}
