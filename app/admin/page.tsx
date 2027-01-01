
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

    useEffect(() => {
        getAppointments();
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

    // Search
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

            {/* Status Message */}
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
        </main>
    );
}
