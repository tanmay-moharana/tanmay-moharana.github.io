import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
    if (!process.env.GEMINI_API_KEY) {
        return NextResponse.json(
            { error: "GEMINI_API_KEY is not set in environment variables. Please add it to your .env.local file." },
            { status: 500 }
        );
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const body = await req.json();
        const { prompt, systemInstruction } = body;

        if (!prompt) {
            return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: systemInstruction || "You are a helpful AI assistant.",
                temperature: 0.7,
            }
        });

        return NextResponse.json({ text: response.text });
    } catch (error: unknown) {
        console.error("Gemini API Error:", error);
        const message = error instanceof Error ? error.message : "Failed to generate response.";
        return NextResponse.json({ error: message || "Failed to generate response." }, { status: 500 });
    }
}
