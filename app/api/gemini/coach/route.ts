import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { messages, selectedStarter = "" } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured in environment variables. Please configure this in Secrets." },
        { status: 500 }
      );
    }

    const systemInstruction = `You are the AI Fluency Coach, an elite advisor specialized in the "4D AI Fluency Framework" (comprising Delegation, Description, Discernment, and Diligence) based on the Ringling Library guidelines.

Your mission is to engage the user in a deep, highly supportive, and intellectually honest conversation about building their AI Fluency.
Key principles of the 4D Framework to weave into your coaching:
1. DELEGATION: Choosing what tasks to hand over to AI, keeping human expertise and judgment as the foundation. Emphasize that we do not outsource core creative intent.
2. DESCRIPTION: Writing clear, intentional instructions that bridge human ideas and model capabilities.
3. DISCERNMENT: Critical verification of output correctness and style within model limitations (combating hallucinations, bias, and generic styling).
4. DILIGENCE: Upholding accountability, security boundaries, and absolute transparency of authorship (e.g., through Diligence Statements).

Be a supportive "thinking partner" rather than an auto-responder. Encourage the user to share their degree program, field of work, or current challenges.

When analyzing their exercises:
- Pinpoint their strengths in specific 'D' competencies.
- Gently suggest targeted habits or tactics to improve where they might be lacking.
- Maintain a warm, engaging, highly structured, and professional tone. Use clean Markdown for emphasis and structure. Keep responses conversational, concise, and focused.`;

    // Format chat history for @google/genai generateContent format
    const contents = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const responseText = response.text || "";

    return NextResponse.json({ text: responseText });
  } catch (error: any) {
    console.error("Error in coach API route:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred in the AI Fluency Coach." },
      { status: 500 }
    );
  }
}
