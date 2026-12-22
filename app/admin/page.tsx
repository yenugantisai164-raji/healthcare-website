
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

export default function AdminDashboard() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState<Appointment | null>(null);

    async function getAppointments() {
        setLoading(true);
        try {
            const response = await fetch("/api/appointments");
            const data = await response.json();

            if (data.success) {
                setAppointments(data.appointments);
            }
        } catch (error) {
            console.error(error);
            alert("Unable to load appointments");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getAppointments();
    }, []);

    async function deleteAppointment(id: string) {
        if (!window.confirm("Are you sure you want to delete?")) return;

        try {
            const response = await fetch(`/api/appointments?id=${id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (data.success) {
                setAppointments((prev) =>
                    prev.filter((item) => item._id !== id)
                );
                alert("Appointment deleted successfully!");
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Delete failed");
        }
    }

    async function updateAppointment(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!editing) return;

        try {
            const response = await fetch("/api/appointments", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(editing),
            });

            const data = await response.json();

            if (data.success) {
                setAppointments((prev) =>
                    prev.map((item) =>
                        item._id === editing._id
                            ? data.appointment
                            : item
                    )
                );

                setEditing(null);
                alert("Appointment updated successfully!");
            } else {
                alert(data.message || "Update failed");
            }
        } catch (error) {
            console.error(error);
            alert("Unable to update appointment");
        }
    }

    const filteredAppointments = appointments.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase()) ||
        item.phone.includes(search)
    );

    return (
        <main style={{
            padding: "30px",
            fontFamily: "Arial",
            background: "#f3f7fa",
            minHeight: "100vh"
        }}>

            <h1 style={{ color: "#087e8b" }}>
                Healthcare Admin Dashboard
            </h1>

            <h2>Appointment Management</h2>

            <div style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "20px"
            }}>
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
                        marginRight: "10px"
                    }}
                />

                <button
                    onClick={getAppointments}
                    style={{
                        padding: "12px 20px",
                        background: "#087e8b",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer"
                    }}
                >
                    Refresh
                </button>
            </div>

            {editing && (
                <form
                    onSubmit={updateAppointment}
                    style={{
                        background: "white",
                        padding: "20px",
                        borderRadius: "10px",
                        marginBottom: "20px"
                    }}
                >
                    <h2 style={{ color: "#087e8b" }}>
                        Edit Appointment
                    </h2>

                    {(["name", "email", "phone", "date", "service"] as const).map((field) => (
                        <div key={field} style={{ marginBottom: "12px" }}>
                            <label style={{
                                display: "block",
                                marginBottom: "5px",
                                textTransform: "capitalize"
                            }}>
                                {field}
                            </label>

                            <input
                                required
                                type={field === "date" ? "date" : "text"}
                                value={editing[field]}
                                onChange={(e) =>
                                    setEditing({
                                        ...editing,
                                        [field]: e.target.value
                                    })
                                }
                                style={{
                                    padding: "10px",
                                    width: "min(100%, 350px)",
                                    border: "1px solid #ccc",
                                    borderRadius: "5px"
                                }}
                            />
                        </div>
                    ))}

                    <button
                        type="submit"
                        style={{
                            padding: "10px 20px",
                            background: "#087e8b",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            marginRight: "10px"
                        }}
                    >
                        Update Appointment
                    </button>

                    <button
                        type="button"
                        onClick={() => setEditing(null)}
                        style={{
                            padding: "10px 20px",
                            background: "#777",
                            color: "white",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer"
                        }}
                    >
                        Cancel
                    </button>
                </form>
            )}

            {loading ? (
                <p>Loading appointments...</p>
            ) : filteredAppointments.length === 0 ? (
                <p>No appointments found.</p>
            ) : (
                <div style={{ overflowX: "auto" }}>
                    <table style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        background: "white"
                    }}>
                        <thead>
                            <tr style={{
                                background: "#087e8b",
                                color: "white"
                            }}>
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
                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.name}</td>
                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.email}</td>
                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.phone}</td>
                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.date}</td>
                                    <td style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>{item.service}</td>

                                    <td style={{
                                        padding: "12px",
                                        borderBottom: "1px solid #ddd",
                                        whiteSpace: "nowrap"
                                    }}>
                                        <button
                                            onClick={() => setEditing({ ...item })}
                                            style={{
                                                background: "#f0ad4e",
                                                color: "white",
                                                border: "none",
                                                padding: "9px 12px",
                                                borderRadius: "5px",
                                                cursor: "pointer",
                                                marginRight: "6px"
                                            }}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteAppointment(item._id)}
                                            style={{
                                                background: "#dc3545",
                                                color: "white",
                                                border: "none",
                                                padding: "9px 12px",
                                                borderRadius: "5px",
                                                cursor: "pointer"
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
