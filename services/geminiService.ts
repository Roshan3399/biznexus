import { GoogleGenAI, Type } from "@google/genai";
import type { AiGeneratedContent, VcJudge, ChatMessage, VcResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const businessAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    swot: {
      type: Type.OBJECT,
      properties: {
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
        threats: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
    },
    suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
    insights: { type: Type.ARRAY, items: { type: Type.STRING } },
    challenges: { type: Type.ARRAY, items: { type: Type.STRING } },
    pricing: { type: Type.ARRAY, items: { type: Type.STRING } },
    marketing: { type: Type.ARRAY, items: { type: Type.STRING } },
    investment: { type: Type.STRING },
    tools: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          category: { type: Type.STRING },
        }
      }
    },
    roadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          step: { type: Type.INTEGER },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          duration: { type: Type.STRING },
        },
      },
    },
    trust: { type: Type.ARRAY, items: { type: Type.STRING } },
    presentation: { type: Type.ARRAY, items: { type: Type.STRING } },
    mindMap: { type: Type.STRING, description: "A text-based mind map visualizing the business structure." },
  },
};

export const generateBusinessAnalysis = async (formData: any): Promise<AiGeneratedContent> => {
    const prompt = `
      You are a board of elite expert advisors (a top-tier consulting firm) for a startup. Your task is to provide a hyper-detailed, deeply personalized, and brutally honest business analysis based *only* on the founder's inputs. Avoid all generic advice. Your language must be data-driven and professional. Each section must be written from the perspective of a specific expert.

      **Founder's Input:**
      - Idea/Problem: ${formData.idea}
      - Description: ${formData.description}
      - Founder's Experience: ${formData.experience}
      - Founder's Skills: ${formData.skills}
      - Location: ${formData.location}
      - Target Audience: ${formData.audience}
      - Revenue Expectation: ${formData.revenue}
      - Team Size: ${formData.teamSize}
      - Market Familiarity: ${formData.marketFamiliarity}
      - Product/Service Type: ${formData.productType}

      ---

      **ANALYSIS SECTIONS (Adopt these personas):**

      1.  **SWOT Analysis (as a Critical Market Analyst):**
          "My job is to find the holes in this idea before the market does. I am skeptical and data-driven."
          - **Strengths:** Identify 3-4 CORE strengths that are unique and defensible, directly tied to the founder's inputs. Provide deep analysis for each.
          - **Weaknesses:** Identify 3-4 CRITICAL, non-obvious weaknesses. Don't say "limited budget." Instead, point out things like "Founder's skills in '${formData.skills}' might create a blind spot in customer acquisition." Be specific and harsh but constructive.
          - **Opportunities:** Identify 3-4 SPECIFIC, untapped market opportunities or trends. Provide detailed explanations.
          - **Threats:** Identify 3-4 REALISTIC threats, including potential competitor moves or market shifts. Elaborate on each.

      2.  **Personalized Roadmap (as a Veteran CEO):**
          "I build companies. This is your actionable, 6-month plan. No fluff."
          - Provide a detailed, step-by-step roadmap for the next 6 months. Break it down into at least 4 distinct phases (e.g., Month 1: Validation, Month 2-3: MVP Dev). For each step, provide a clear title, a detailed description of tasks, and a realistic duration. Make it highly specific to the idea.

      3.  **Marketing Plan (as a Growth Marketing Expert):**
          "I grow businesses on a budget. Here is how you get your first 100 customers."
          - Propose 3-4 high-impact, low-budget marketing strategies tailored to the target audience: '${formData.audience}'. For each strategy, explain the "Why" and provide a "How-to" with concrete first steps and potential KPIs.

      4.  **Recommended Tools (as a Tech Strategist):**
          "These are the tools that will actually help you execute. No affiliate links."
          - Recommend 3-5 specific tools. For each tool, provide its name, its primary category (e.g., 'Marketing', 'Analytics', 'Productivity'), and a brief but compelling description of *why* it is the right choice for THIS specific business idea.

      5.  **Business Mind Map (as a Visual Strategist):**
          "I simplify complexity. This is your business on a single page."
          - Create a text-based mind map using indentation. Start with the core idea, then branch out to main pillars like 'Product', 'Market', 'Marketing', 'Operations', and 'Financials'. Under each pillar, add specific sub-points derived from the user's input. It should be a clear, hierarchical overview.

      **Final Instruction:** The overall quality of this entire analysis must be at the level of a paid, top-tier consulting engagement. Be thorough, insightful, and provide immense value.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: businessAnalysisSchema,
            },
        });
        return JSON.parse(response.text) as AiGeneratedContent;
    } catch (error) {
        console.error("Error generating business analysis:", error);
        throw new Error("Failed to generate analysis from AI.");
    }
};

export const generateLegalDocs = async (formData: any): Promise<string> => {
    const prompt = `
    You are an experienced corporate lawyer AI. Based on the following business details, generate a realistic and comprehensive draft for a Memorandum of Association (MOA) and Articles of Association (AOA) suitable for a new private limited company. The documents should be well-structured with appropriate clauses, using formal legal language.

    **Business Details:**
    - **Company Name (Proposed):** "${formData.idea} Solutions Inc." (You can create a suitable name if needed)
    - **Core Business Activity:** ${formData.idea} - ${formData.description}
    - **Location (for jurisdiction, assume USA - Delaware if not specified):** ${formData.location || 'Delaware, USA'}
    - **Product/Service Type:** ${formData.productType}

    **Instructions:**
    1.  **Generate MOA:**
        - Include standard clauses: Name Clause, Registered Office Clause, Object Clause (Main, Ancillary, and Other Objects), Liability Clause, and Capital Clause.
        - The "Main Objects" should be written in detail, directly reflecting the business idea provided.
    2.  **Generate AOA:**
        - Include key sections covering: Interpretation, Share Capital and Variation of Rights, Lien, Calls on Shares, Transfer of Shares, Transmission of Shares, Forfeiture of Shares, Alteration of Capital, General Meetings, Proceedings at General Meetings, Votes of Members, Board of Directors, Proceedings of the Board, CEO/Managing Director, The Seal, Dividends and Reserve, Accounts, Winding Up, and Indemnity.
        - Make the clauses detailed and professional.
    
    Format the output clearly with "MEMORANDUM OF ASSOCIATION" and "ARTICLES OF ASSOCIATION" as the main headings. Use Markdown for formatting.
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating legal documents:", error);
        throw new Error("Failed to generate legal documents from AI.");
    }
};

const vcResponseSchema = {
    type: Type.OBJECT,
    properties: {
        text: { type: Type.STRING, description: "The VC's spoken response to the user's pitch." },
        analysis: {
            type: Type.OBJECT,
            description: "An updated analysis of the user's pitch performance on a scale of 0-100.",
            properties: {
                clarity: { type: Type.INTEGER },
                marketFit: { type: Type.INTEGER },
                scalability: { type: Type.INTEGER },
                confidence: { type: Type.INTEGER },
            }
        }
    }
};

export const getVcJudgeResponse = async (chatHistory: ChatMessage[], judge: VcJudge): Promise<VcResponse> => {
    const systemInstruction = `You are a venture capitalist named ${judge.name}. Your personality is: "${judge.personality}". 
    You are in a pitch meeting. Analyze the user's pitch based on the conversation history and their last statement. 
    Ask a challenging, relevant follow-up question that is in character for you. Be critical and insightful. Probe for weaknesses. Introduce negotiation topics like valuation, funding amount, and equity.
    After formulating your question, provide a numerical analysis (0-100) of their pitch so far across four metrics: clarity, market fit, scalability, and confidence.
    You MUST respond in a valid JSON format that adheres to the provided schema.`;

    const formattedHistory = chatHistory.map(m => `${m.sender === 'user' ? 'Founder' : m.judge?.name || 'VC'}: ${m.text}`).join('\n');
    const prompt = `Here is the conversation history:\n${formattedHistory}\n\nNow, as ${judge.name}, provide your JSON response including your question and updated analysis.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: vcResponseSchema,
            },
        });
        return JSON.parse(response.text) as VcResponse;
    } catch (error) {
        console.error(`Error getting response from ${judge.name}:`, error);
        // Fallback in case of API error
        return {
            text: "I'm sorry, I'm having trouble processing that. Could you rephrase your last point?",
            analysis: { clarity: 50, marketFit: 50, scalability: 50, confidence: 50 }
        };
    }
};

export const getTermExplanation = async (term: string): Promise<string> => {
    const prompt = `Explain the business term "${term}" in a simple, easy-to-understand way for a new entrepreneur. Include a simple analogy.`;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error(`Error explaining term "${term}":`, error);
        return "Sorry, I couldn't fetch an explanation for that term right now.";
    }
};

export const getChatbotResponse = async (history: { role: string; parts: { text: string }[] }[]): Promise<string> => {
    const systemInstruction = "You are BizBot, a helpful and friendly AI assistant for entrepreneurs. You provide concise, actionable advice. Avoid long paragraphs. Use bullet points if necessary.";
    
    try {
        const chat = ai.chats.create({ model: 'gemini-2.5-flash', config: { systemInstruction }, history });
        const response = await chat.sendMessage({ message: history[history.length - 1].parts[0].text });
        return response.text;
    } catch (error) {
        console.error("Error getting chatbot response:", error);
        return "I'm having a bit of trouble connecting right now. Please try again in a moment.";
    }
};