import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize Gemini client with proper User-Agent header for AI Studio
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
    const body = await req.json();
    const { reflections, stylePreset = "standard", chatHistory = [], message = "" } = body;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured in environment variables. Please check Settings > Secrets." },
        { status: 500 }
      );
    }

    // Build reflection context string
    const contextString = reflections ? `
PROJECT DETAILS:
- Name/Description: ${reflections.projectName || "Not specified"}
- Target Audience: ${reflections.targetAudience || "Not specified"}

1. CREATION DILIGENCE:
- Chosen AI Systems: ${reflections.aiSystems || "Not specified"}
- Shared Data/Privacy: ${reflections.dataShared || "Not specified"}
- Ethical/Privacy Considerations: ${reflections.ethicalConsiderations || "Not specified"}

2. TRANSPARENCY DILIGENCE:
- Audience Expectations: ${reflections.audienceExpectations || "Not specified"}
- Specific Contributions of AI: ${reflections.aiContributions || "Not specified"}

3. DEPLOYMENT DILIGENCE:
- Verification Steps: ${reflections.verificationSteps || "Not specified"}
- Meeting Quality Standards: ${reflections.qualityStandards || "Not specified"}
- Assertion of Responsibility: ${reflections.responsibilityAssertion || "Not specified"}
` : "No reflection data provided yet.";

    const systemInstruction = `You are an expert advisor on AI Ethics and Responsible AI Collaboration.
Your task is to draft and refine clear, transparent, and professional Diligence Statements for projects where humans collaborated with AI.

A complete diligence statement MUST address:
1. Which AI systems were used and why.
2. How the AI contributed to the project (e.g., outlining, code generation, drafting, editing).
3. The rigorous human review/verification process employed to ensure accuracy and quality.
4. An absolute assertion of the human's final responsibility and accountability for the output.

No brackets (like "[Insert Project]") should remain in your draft if the information is available or can be reasonably formulated from the context. If details are missing, draft it naturally with general, clean flow.

STYLE PRESETS:
- "standard": Balanced, clear, professional, and accessible.
- "academic": Rigorous, objective, aligned with scholarly disclosure guidelines and peer-review integrity.
- "professional": Corporate, structured, polished, emphasizing data security, compliance, and quality standards.
- "minimalist": Single, powerful paragraph. Extremely clean and high-impact.
- "exhaustive": Detailed, multi-paragraph document with specific headers for Creation, Transparency, and Deployment Diligence.

Always output ONLY the drafted Diligence Statement in Markdown format. Avoid any chatty preamble or postscript (e.g., do not say "Here is your statement:"). Start directly with the text.`;

    let prompt = "";
    if (message) {
      // Chat refinement mode
      prompt = `Here is the current project reflection context:
${contextString}

Style Preset selected: "${stylePreset}"

The user has a current draft and wishes to refine it with the following request:
"${message}"

Please rewrite the Diligence Statement incorporating their request. Maintain proper markdown structure and ensure the core values of diligence (Creation, Transparency, Deployment, and final Human Responsibility) are preserved. Output ONLY the refined statement.`;
    } else {
      // Initial draft mode
      prompt = `Please draft a new Diligence Statement for the following project reflection context:
${contextString}

Style Preset selected: "${stylePreset}"

Ensure the output is beautifully structured in Markdown. Avoid empty bracket placeholders. Output ONLY the drafted statement.`;
    }

    // Prepare contents array for the chat/generate call
    // If there is chat history, we can include it to provide continuous conversational refinement.
    const contents: any[] = [];
    
    // Add history in the format expected by the generateContent API
    if (chatHistory && chatHistory.length > 0) {
      for (const msg of chatHistory) {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }]
        });
      }
    }

    // Add current prompt
    contents.push({
      role: "user",
      parts: [{ text: prompt }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const statementText = response.text || "";

    return NextResponse.json({ statement: statementText });
  } catch (error: any) {
    console.error("Error in diligence draft route:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred while generating the diligence statement." },
      { status: 500 }
    );
  }
}
