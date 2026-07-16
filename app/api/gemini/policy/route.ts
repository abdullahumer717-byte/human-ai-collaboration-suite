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
    const answers = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured in environment variables. Please configure this in Secrets." },
        { status: 500 }
      );
    }

    const systemInstruction = `You are a Senior AI Policy and Ethics Architect. Your task is to compile a highly polished, actionable, and legally-cognizant "Personal AI Policy & Collaboration Charter".

The policy must synthesize the user's input into a beautiful, publication-ready document structured in professional Markdown. It should contain:
1. EXECUTIVE DECLARATION: A firm statement of ethical intention, commitment, and personal authorship liability.
2. CONTEXT-SPECIFIC STANDARDS: How and when AI will be engaged (across Professional, Academic, and Personal spheres).
3. DATA AND SECURITY BOUNDARIES: Rigid limits regarding confidential data, credentials, and API safety.
4. QUALITY CONTROL & VERIFICATION PROTOCOLS: Structured checklists for testing, line-by-line validation, and contrast/accessibility reviews.
5. ETHICAL DECISION MATRIX: A custom rubric for handling potential bias, hallucinations, or intellectual property rights relevant to their field.
6. TRANSPARENCY & DISCLOSURE FRAMEWORK:
   - Clear rule-sets explaining *when* to disclose.
   - Ready-to-copy Templates for:
     a) A Minimalist Footer Attribution.
     b) A Structured Academic Attribution.
     c) A Professional SLA/Client Disclosure Statement.

Make the output feel authoritative, deeply structured, and inspiring. Use clean Markdown elements (headers, dividers, blockquotes, code-blocks for templates). Avoid brackets like "[Your Name]" and instead formulate clean, natural boilerplate phrasing.`;

    const prompt = `Please build a customized Personal AI Policy using the following user inputs:
- Context Standards: ${answers.contextStandards || "Not specified"}
- Sensitive Information Boundaries: ${answers.dataBoundaries || "Not specified"}
- Quality Control Protocol: ${answers.qualityControl || "Not specified"}
- Field-Specific Ethical Issues: ${answers.ethicalIssues || "Not specified"}
- Decision-Making Criteria for Dilemmas: ${answers.decisionCriteria || "Not specified"}
- Affected Stakeholder Perspectives: ${answers.stakeholderPerspectives || "Not specified"}
- Disclosure Rules & Trigger Levels: ${answers.disclosureRules || "Not specified"}
- Desired Attribution/Attestation Level: ${answers.attestationLevel || "Standard"}

Compile this into a complete, professional charter. Start directly with the policy title and preamble.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const responseText = response.text || "";

    return NextResponse.json({ policy: responseText });
  } catch (error: any) {
    console.error("Error in policy API route:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred while compiling the AI Policy." },
      { status: 500 }
    );
  }
}
