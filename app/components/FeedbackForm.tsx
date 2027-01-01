
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function FeedbackForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [rating, setRating] = useState("5");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setStatus("");

        const { error } = await supabase
            .from("patient_feedback")
            .insert([
                {
                    name,
                    email: email || null,
                    rating: Number(rating),
                    message,
                },
            ]);

        setLoading(false);

        if (error) {
            console.error("Feedback error:", error.message);
            setStatus("Unable to submit feedback. Please try again.");
            return;
        }

        setStatus("Thank you! Your feedback was submitted successfully.");
        setName("");
        setEmail("");
        setRating("5");
        setMessage("");
    }

    return (
        <section style={{
            maxWidth: "600px",
            margin: "40px auto",
            padding: "25px",
            borderRadius: "15px",
            background: "#f4fafa",
        }}>
            <h2 style={{ color: "#087f8c", textAlign: "center" }}>
                Patient Feedback
            </h2>

            <form onSubmit={handleSubmit}>
                <label>Your Name</label>
                <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    style={inputStyle}
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    style={inputStyle}
                />

                <label>Rating</label>
                <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    style={inputStyle}
                >
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Very Good</option>
                    <option value="3">3 - Good</option>
                    <option value="2">2 - Average</option>
                    <option value="1">1 - Poor</option>
                </select>

                <label>Your Feedback</label>
                <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your feedback..."
                    rows={4}
                    style={inputStyle}
                />

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "13px",
                        background: "#087f8c",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "bold",
                    }}
                >
                    {loading ? "Submitting..." : "Submit Feedback"}
                </button>

                {status && <p role="status">{status}</p>}
            </form>
        </section>
    );
}

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    margin: "8px 0 18px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    boxSizing: "border-box",
};
