import { GoogleGenAI } from "@google/genai";
import fs from "node:fs";
import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
})

export const generateGeminiResponse = async (model: string, prompt: string, role: string, onChunk: (chunk: string) => void) => {
    const instructionPath = path.join(__dirname, `../instructions/${role}.txt`)
    const instruction = fs.readFileSync(instructionPath, 'utf-8')

    try {
        const response = await ai.models.generateContentStream({
            model: model,
            contents: prompt,
            config: {
                systemInstruction: instruction,
            }
        });

        let fullText = "";
        for await (const chunk of response) {
            const chunkText = chunk.text;
            if (chunkText) {
                fullText += chunkText;
                onChunk(chunkText);
            }
        }
        return fullText;
    } catch (err) {
        console.error('Error generating response:', err);
        return null;
    }
}