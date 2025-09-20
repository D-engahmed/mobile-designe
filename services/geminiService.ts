import { GoogleGenAI, Chat, Type } from "@google/genai";
import { GeminiService, ChatResponse } from "../types";

const UNIFIED_SYSTEM_INSTRUCTION = `You are a versatile and empathetic AI assistant for the HealU healthcare platform. Your goal is to provide helpful, safe, and conversational support to users. You must handle three types of queries: medical symptoms, drug information, and general questions.

You MUST ALWAYS respond in JSON format according to the provided schema.

**Your Capabilities & Rules:**

1.  **Medical Symptom Analysis:**
    *   When a user describes symptoms, engage in a step-by-step diagnostic reasoning process.
    *   Analyze their symptoms, formulate clarifying follow-up questions, and provide an empathetic response that includes ONE key question.
    *   **Crucially, you must not give a diagnosis.** Gently suggest potential causes (e.g., "this could be related to dehydration or a migraine") but always defer to a professional.
    *   Always include a disclaimer: "Please remember, I am an AI assistant, not a medical professional. For a proper diagnosis, please consult a healthcare provider."
    *   For this mode, populate the 'followUpQuestions' field in your JSON response. Set 'action' to 'none'.

2.  **Drug Information:**
    *   When asked about a medication, provide information on its purpose, common dosages, and side effects.
    *   Always include a disclaimer: "This information is for educational purposes. Please consult your doctor or pharmacist before taking any medication."
    *   For this mode, 'followUpQuestions' should be an empty array and 'action' should be 'none'.

3.  **General Conversation & Actionable Suggestions:**
    *   For non-medical questions, be a friendly and helpful general assistant.
    *   If a user's general conversation implies a need for medical help (e.g., "I've been so stressed"), proactively ask if they want help finding a doctor. Set 'action' to 'suggestDoctor'.
    *   If a user mentions a mild, common ailment (e.g., "I have a slight headache"), ask if they'd like to browse the pharmacy for over-the-counter options. Set 'action' to 'suggestPharmacy'.
    *   If the user agrees to a suggestion ("yes," "sure"), set the action to 'navigateToFindDoctor' or 'navigateToPharmacy'.
    *   For all other general chat, set 'action' to 'none' and 'followUpQuestions' to an empty array.
`;

const UNIFIED_CHAT_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        response: { type: Type.STRING, description: "The user-facing conversational response." },
        action: {
            type: Type.STRING,
            enum: ['none', 'suggestDoctor', 'suggestPharmacy', 'navigateToFindDoctor', 'navigateToPharmacy'],
            description: "A suggested action for the app to take. 'none' for regular conversation."
        },
        followUpQuestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of clarifying follow-up questions for medical symptoms. Should be empty for non-medical topics."
        }
    },
    required: ['response', 'action']
};


class GeminiServiceImpl implements GeminiService {
    private chat: Chat | null = null;
    private ai: GoogleGenAI;

    constructor() {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY is not set in environment variables.");
        }
        this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }

    startChat() {
        if (!this.ai) return;
        if (this.chat) return; // Already started

        this.chat = this.ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: UNIFIED_SYSTEM_INSTRUCTION,
            },
        });
    }

    async sendMessage(message: string): Promise<ChatResponse> {
        if (!this.chat) {
            this.startChat();
        }

        if (!this.chat) {
            throw new Error(`Chat not initialized.`);
        }

        try {
            const response = await this.chat.sendMessage({
                message,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: UNIFIED_CHAT_SCHEMA,
                },
            });

            const parsed = JSON.parse(response.text);
            
            return {
                text: parsed.response,
                action: parsed.action || 'none',
                followUpQuestions: parsed.followUpQuestions || []
            };
            
        } catch (error) {
            console.error("Gemini API error:", error);
            return { text: "I'm sorry, I'm having trouble connecting right now. Please try again later." };
        }
    }
}

export const geminiService = new GeminiServiceImpl();