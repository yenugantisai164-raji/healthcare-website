
"use client";

import { useEffect, useState } from "react";

interface Appointment {
    _id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    service: string;
}

interface PatientFeedback {
    id: string;
    name: string;
    email: string;
    rating: number;
    message: string;
    created_at: string;
}

const healthcareServices = [
    "General Medicine",
    "Cardiology",
    "Dental Care",
    "Dermatology",
    "Pediatrics",
    "Gynecology",
    "Emergency Care",
];

export default function AdminDashboard() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState<Appointment | null>(null);
    const [message, setMessage] = useState("");
    const [updating, setUpdating] = useState(false);

    const [feedback, setFeedback] = useState<PatientFeedback[]>([]);
    const [feedbackLoading, setFeedbackLoading] = useState(true);
    const [feedbackMessage, setFeedbackMessage] = useState("");

    // GET - Load appointments
    async function getAppointments() {
        setLoading(true);

        try {
            const response = await fetch("/api/appointments", {
                cache: "no-store",
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setAppointments(data.appointments);
            } else {
                setMessage(data.message || "Unable to load appointments");
            }
        } catch (error) {
            console.error("GET Error:", error);
            setMessage("Unable to load appointments");
        } finally {
            setLoading(false);
        }
    }

    // GET - Load patient feedback
    async function getFeedback() {
        setFeedbackLoading(true);
        setFeedbackMessage("");

        try {
            const response = await fetch("/api/admin/feedback", {
                cache: "no-store",
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setFeedback(data.feedback || []);
            } else {
                setFeedbackMessage(
                    data.message || "Unable to load feedback."
                );
            }
        } catch (error) {
            console.error("Feedback GET Error:", error);
            setFeedbackMessage("Unable to load patient feedback.");
        } finally {
            setFeedbackLoading(false);
        }
    }

    useEffect(() => {
        getAppointments();
        getFeedback();
    }, []);

    // DELETE - Delete appointment
    async function deleteAppointment(id: string) {
        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {
            const response = await fetch(
                `/api/appointments?id=${encodeURIComponent(id)}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                setAppointments((prev) =>
                    prev.filter((item) => item._id !== id)
                );

                if (editing?._id === id) {
                    setEditing(null);
                }

                setMessage("Appointment deleted successfully!");
            } else {
                setMessage(data.message || "Delete failed");
            }
        } catch (error) {
            console.error("DELETE Error:", error);
            setMessage("Delete failed");
        }
    }

    // PUT - Update appointment
    async function updateAppointment(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        if (!editing) return;

        const updatedData = {
            id: editing._id,
            name: editing.name.trim(),
            email: editing.email.trim(),
            phone: editing.phone.trim(),
            date: editing.date,
            service: editing.service,
        };

        if (
            !updatedData.id ||
            !updatedData.name ||
            !updatedData.email ||
            !updatedData.phone ||
            !updatedData.date ||
            !updatedData.service
        ) {
            setMessage("Please fill all fields.");
            return;
        }

        setUpdating(true);
        setMessage("Updating appointment...");

        try {
            const response = await fetch("/api/appointments", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedData),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setAppointments((prev) =>
                    prev.map((item) =>
                        item._id === editing._id
                            ? data.appointment
                            : item
                    )
                );

                setEditing(null);
                setMessage("Appointment updated successfully!");

                await getAppointments();
            } else {
                setMessage(
                    data.message || data.error || "Update failed"
                );
            }
        } catch (error) {
            console.error("PUT Error:", error);
            setMessage("Unable to update appointment");
        } finally {
            setUpdating(false);
        }
    }

    // Search appointments
    const filteredAppointments = appointments.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase()) ||
        item.phone.includes(search)
    );

    return (
        <main
            style={{
                padding: "30px",
                fontFamily: "Arial",
                background: "#f3f7fa",
                minHeight: "100vh",
            }}
        >
            <h1 style={{ color: "#087e8b" }}>
                Healthcare Admin Dashboard
            </h1>

            {/* APPOINTMENT MANAGEMENT */}
            <h2>Appointment Management</h2>

            {/* Search and Refresh */}
            <div
                style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "10px",
                    marginBottom: "20px",
                }}
            >
                <h3>Total Appointments: {appointments.length}</h3>

                <input
                    type="text"
                    placeholder="Search by name, email or phone"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        padding: "12px",
                        width: "min(100%, 350px)",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        marginRight: "10px",
                    }}
                />

                <button
                    type="button"
                    onClick={getAppointments}
                    style={{
                        padding: "12px 20px",
                        background: "#087e8b",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                    }}
                >
                    Refresh
                </button>
            </div>

            {/* Appointment Status Message */}
            {message && (
                <p
                    style={{
                        background: "white",
                        padding: "12px",
                        borderRadius: "6px",
                    }}
                >
                    {message}
                </p>
            )}

            {/* Edit Appointment Form */}
            {editing && (
                <form
                    onSubmit={updateAppointment}
                    style={{
                        background: "white",
                        padding: "20px",
                        borderRadius: "10px",
                        marginBottom: "20px",
                    }}
                >
                    <h2 style={{ color: "#087e8b" }}>
                        Edit Appointment
                    </h2>

                    {(
                        ["name", "email", "phone", "date", "service"] as const
                    ).map((field) => (
                        <div
                            key={field}
                            style={{ marginBottom: "12px" }}
                        >
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "5px",
                                    textTransform: "capitalize",
                                }}
                            >
                                {field}
                            </label>

                            {field === "service" ? (
                                <select
                                    required
                                    value={editing.service}
                                    onChange={(e) =>
                                        setEditing({
                                            ...editing,
                                            service: e.target.value,
                                        })
                                    }
                                    style={{
                                        padding: "10px",
                                        width: "min(100%, 350px)",
                                        border: "1px solid #ccc",
                                        borderRadius: "5px",
                                    }}
                                >
                                    {healthcareServices.map((service) => (
                                        <option
                                            key={service}
                                            value={service}
                                        >
                                            {service}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    required
                                    type={
                                        field === "date"
                                            ? "date"
                                            : field === "email"
                                                ? "email"
                                                : "text"
                                    }
                                    value={editing[field]}
                                    onChange={(e) =>
                                        setEditing({
                                            ...editing,
                                            [field]: e.target.value,
                                        })
                                    }
                                    style={{
                                        padding: "10px",
                                        width: "min(100%, 350px)",
                                        border: "1px solid #ccc",
                                        borderRadius: "5px",
                                    }}
                                />
                            )}
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={updating}
                        style={{
                            padding: "10px 20px",
                            background: "#087e8b",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            marginRight: "10px",
                            opacity: updating ? 0.6 : 1,
                        }}
                    >
                        {updating ? "Updating..." : "Update Appointment"}
                    </button>

                    <button
                        type="button"
                        disabled={updating}
                        onClick={() => setEditing(null)}
                        style={{
                            padding: "10px 20px",
                            background: "#777",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                        }}
                    >
                        Cancel
                    </button>
                </form>
            )}

            {/* Appointment Table */}
            {loading ? (
                <p>Loading appointments...</p>
            ) : filteredAppointments.length === 0 ? (
                <p>No appointments found.</p>
            ) : (
                <div style={{ overflowX: "auto" }}>
                    <table
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            background: "white",
                        }}
                    >
                        <thead>
                            <tr
                                style={{
                                    background: "#087e8b",
                                    color: "white",
                                }}
                            >
                                <th style={{ padding: "12px" }}>Name</th>
                                <th style={{ padding: "12px" }}>Email</th>
                                <th style={{ padding: "12px" }}>Phone</th>
                                <th style={{ padding: "12px" }}>Date</th>
                                <th style={{ padding: "12px" }}>Service</th>
                                <th style={{ padding: "12px" }}>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredAppointments.map((item) => (
                                <tr key={item._id}>
                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                        {item.name}
                                    </td>

                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                        {item.email}
                                    </td>

                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                        {item.phone}
                                    </td>

                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                        {item.date}
                                    </td>

                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
                                        {item.service}
                                    </td>

                                    <td
                                        style={{
                                            padding: "12px",
                                            borderBottom: "1px solid #ddd",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditing({ ...item });
                                                setMessage("");
                                            }}
                                            style={{
                                                background: "#f0ad4e",
                                                color: "white",
                                                border: "none",
                                                padding: "9px 12px",
                                                borderRadius: "5px",
                                                cursor: "pointer",
                                                marginRight: "6px",
                                            }}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => deleteAppointment(item._id)}
                                            style={{
                                                background: "#dc3545",
                                                color: "white",
                                                border: "none",
                                                padding: "9px 12px",
                                                borderRadius: "5px",
                                                cursor: "pointer",
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* PATIENT FEEDBACK MANAGEMENT */}
            <section
                style={{
                    marginTop: "40px",
                    background: "white",
                    padding: "25px",
                    borderRadius: "10px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}
            >
                <h2 style={{ color: "#087e8b" }}>
                    Patient Feedback Management
                </h2>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "12px",
                        marginBottom: "20px",
                    }}
                >
                    <h3>Total Feedback: {feedback.length}</h3>

                    <button
                        type="button"
                        onClick={getFeedback}
                        disabled={feedbackLoading}
                        style={{
                            padding: "11px 20px",
                            background: "#087e8b",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                        }}
                    >
                        {feedbackLoading ? "Loading..." : "Refresh Feedback"}
                    </button>
                </div>

                {feedbackMessage && (
                    <p style={{ color: "#dc3545" }}>
                        {feedbackMessage}
                    </p>
                )}

                {feedbackLoading ? (
                    <p>Loading patient feedback...</p>
                ) : feedback.length === 0 ? (
                    <p>No patient feedback available yet.</p>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table
                            style={{
                                width: "100%",
                                borderCollapse: "collapse",
                                minWidth: "650px",
                            }}
                        >
                            <thead>
                                <tr
                                    style={{
                                        background: "#087e8b",
                                        color: "white",
                                    }}
                                >
                                    <th style={{ padding: "12px" }}>Patient Name</th>
                                    <th style={{ padding: "12px" }}>Email</th>
                                    <th style={{ padding: "12px" }}>Rating</th>
                                    <th style={{ padding: "12px" }}>Feedback</th>
                                    <th style={{ padding: "12px" }}>Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {feedback.map((item) => (
                                    <tr key={item.id}>
                                        <td
                                            style={{
                                                padding: "12px",
                                                borderBottom: "1px solid #ddd",
                                            }}
                                        >
                                            {item.name}
                                        </td>

                                        <td
                                            style={{
                                                padding: "12px",
                                                borderBottom: "1px solid #ddd",
                                            }}
                                        >
                                            {item.email}
                                        </td>

                                        <td
                                            style={{
                                                padding: "12px",
                                                borderBottom: "1px solid #ddd",
                                                color: "#e6a700",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {"★".repeat(
                                                Math.max(0, Math.min(5, item.rating || 0))
                                            )}
                                            {"☆".repeat(
                                                5 - Math.max(0, Math.min(5, item.rating || 0))
                                            )}
                                        </td>

                                        <td
                                            style={{
                                                padding: "12px",
                                                borderBottom: "1px solid #ddd",
                                                maxWidth: "300px",
                                                overflowWrap: "anywhere",
                                            }}
                                        >
                                            {item.message}
                                        </td>

                                        <td
                                            style={{
                                                padding: "12px",
                                                borderBottom: "1px solid #ddd",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {item.created_at
                                                ? new Date(item.created_at).toLocaleDateString()
                                                : "N/A"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
}
