
"use client";

import { useState } from "react";

type ChatMessage = {
    role: "user" | "ai";
    text: string;
};

export default function HealthcareAgent() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [chat, setChat] = useState<ChatMessage[]>([
        {
            role: "ai",
            text: "Hello! 👋 Welcome to MediCare AI. How can I help you today?",
        },
    ]);

    async function sendMessage(text?: string) {
        const question = (text || message).trim();

        if (!question || loading) return;

        const previousChat = chat;

        setChat((old) => [
            ...old,
            { role: "user", text: question },
        ]);

        setMessage("");
        setLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: question,
                    history: previousChat
                        .filter((item) => item.role !== "ai" ||
                            previousChat.indexOf(item) !== 0)
                        .map((item) => ({
                            role: item.role === "ai" ? "assistant" : "user",
                            content: item.text,
                        })),
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || "AI service unavailable.");
            }

            setChat((old) => [
                ...old,
                { role: "ai", text: data.reply },
            ]);
        } catch (error) {
            console.error("Chat error:", error);

            setChat((old) => [
                ...old,
                {
                    role: "ai",
                    text: "Sorry! I am unable to connect right now. Please try again.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={styles.container}>
            {isOpen && (
                <div style={styles.chatBox}>
                    <div style={styles.header}>
                        <div>
                            <strong>🤖 MediCare AI</strong>
                            <div style={{ fontSize: "12px" }}>
                                AI Healthcare Virtual Assistant
                            </div>
                        </div>

                        <button
                            style={styles.close}
                            onClick={() => setIsOpen(false)}
                        >
                            ✕
                        </button>
                    </div>

                    <div style={styles.messages}>
                        {chat.map((item, index) => (
                            <div
                                key={index}
                                style={{
                                    ...styles.message,
                                    alignSelf:
                                        item.role === "user"
                                            ? "flex-end"
                                            : "flex-start",
                                    background:
                                        item.role === "user"
                                            ? "#d9f5ee"
                                            : "#f1f5f9",
                                }}
                            >
                                {item.text}
                            </div>
                        ))}

                        {loading && (
                            <div style={styles.message}>
                                MediCare AI is thinking... 🤖
                            </div>
                        )}
                    </div>

                    <div style={styles.quickActions}>
                        <button
                            disabled={loading}
                            onClick={() => sendMessage("Show healthcare services")}
                        >
                            Services
                        </button>

                        <button
                            disabled={loading}
                            onClick={() => sendMessage("Tell me about available doctors")}
                        >
                            Doctors
                        </button>

                        <button
                            disabled={loading}
                            onClick={() => sendMessage("How can I book an appointment?")}
                        >
                            Appointment
                        </button>

                        <button
                            disabled={loading}
                            onClick={() => sendMessage("What should I do in an emergency?")}
                        >
                            Emergency
                        </button>
                    </div>

                    <div style={styles.inputArea}>
                        <input
                            value={message}
                            disabled={loading}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") sendMessage();
                            }}
                            placeholder="Ask me something..."
                        />

                        <button
                            disabled={loading}
                            onClick={() => sendMessage()}
                        >
                            ➤
                        </button>
                    </div>

                    <div style={styles.disclaimer}>
                        AI provides general information only. Not a medical diagnosis.
                    </div>
                </div>
            )}

            <button
                style={styles.floatingButton}
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "✕" : "🤖"}
            </button>
        </div>
    );
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        position: "fixed",
        right: "25px",
        bottom: "25px",
        zIndex: 9999,
        fontFamily: "Arial, sans-serif",
    },
    floatingButton: {
        width: "65px",
        height: "65px",
        borderRadius: "50%",
        border: "none",
        background: "#087f8c",
        color: "white",
        fontSize: "27px",
        cursor: "pointer",
        boxShadow: "0 5px 20px #0003",
    },
    chatBox: {
        width: "340px",
        height: "480px",
        maxWidth: "calc(100vw - 35px)",
        background: "white",
        borderRadius: "16px",
        boxShadow: "0 5px 30px #0003",
        marginBottom: "15px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
    },
    header: {
        background: "#087f8c",
        color: "white",
        padding: "17px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
    close: {
        background: "transparent",
        border: "none",
        color: "white",
        fontSize: "20px",
        cursor: "pointer",
    },
    messages: {
        flex: 1,
        padding: "12px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        overflowY: "auto",
    },
    message: {
        padding: "11px",
        borderRadius: "12px",
        maxWidth: "85%",
        fontSize: "13px",
        lineHeight: 1.5,
    },
    quickActions: {
        display: "flex",
        flexWrap: "wrap",
        gap: "6px",
        padding: "8px",
    },
    inputArea: {
        display: "flex",
        padding: "10px",
        gap: "7px",
        borderTop: "1px solid #eee",
    },
    disclaimer: {
        textAlign: "center",
        fontSize: "10px",
        color: "#777",
        padding: "6px",
    },
};
