
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                setError(data.message || "Login failed");
                return;
            }

            router.push("/admin");
            router.refresh();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#eef8f8",
            padding: "20px",
        }}>
            <form onSubmit={handleLogin} style={{
                width: "100%",
                maxWidth: "400px",
                background: "white",
                padding: "35px",
                borderRadius: "16px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
            }}>
                <h1 style={{ textAlign: "center", color: "#087f8c" }}>
                    Admin Login
                </h1>

                <p style={{ textAlign: "center", color: "#666" }}>
                    MediCare Healthcare Dashboard
                </p>

                <label>Username</label>
                <input
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    autoComplete="username"
                    style={inputStyle}
                />

                <label>Password</label>
                <input
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    style={inputStyle}
                />

                {error && <p style={{ color: "red" }}>{error}</p>}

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
                        fontWeight: "bold",
                        cursor: "pointer",
                    }}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </main>
    );
}

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    margin: "10px 0 20px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    boxSizing: "border-box",
};

