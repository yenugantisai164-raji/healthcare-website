
import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { message, history = [] } = await request.json();

        if (!message || typeof message !== "string") {
            return NextResponse.json(
                { success: false, error: "Please enter a message." },
                { status: 400 }
            );
        }

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content:
                        "You are MediCare AI, a helpful healthcare information assistant. Give simple, safe general health information. Never diagnose or prescribe medicines. For emergencies in India, advise calling 112 or 108. Encourage users to consult qualified doctors.",
                },
                ...history.slice(-10),
                { role: "user", content: message },
            ],
        });

        return NextResponse.json({
            success: true,
            reply: response.choices[0]?.message?.content || "Please try again.",
        });
    } catch (error) {
        console.error("Chat API error:", error);

        return NextResponse.json(
            { success: false, error: "AI service is unavailable. Please try again." },
            { status: 500 }
        );
    }
}
