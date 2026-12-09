
import { useEffect, useState } from "react";
import API from "../api/axios";
import ManagerNavbar from "../components/ManagerNavbar";

function ShiftManagement() {
    const [shifts, setShifts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        title: "",
        description: "",
        startAt: "",
        endAt: ""
    });

    // Fetch all shifts
    const fetchShifts = async () => {
        try {
            const response = await API.get("/shifts");
            setShifts(response.data.shifts || response.data || []);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load shifts.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShifts();
    }, []);

    // Handle form inputs
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Reset form
    const resetForm = () => {
        setForm({
            title: "",
            description: "",
            startAt: "",
            endAt: ""
        });
        setEditingId(null);
    };

    // Convert date to datetime-local format
    const formatDateForInput = (date) => {
        const value = new Date(date);
        const localDate = new Date(
            value.getTime() - value.getTimezoneOffset() * 60000
        );
        return localDate.toISOString().slice(0, 16);
    };

    // Create or update shift
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (new Date(form.endAt) <= new Date(form.startAt)) {
            setError("End time must be after start time.");
            return;
        }

        const shiftData = {
            title: form.title,
            description: form.description,
            startAt: new Date(form.startAt).toISOString(),
            endAt: new Date(form.endAt).toISOString()
        };

        try {
            if (editingId) {
                await API.put(`/shifts/${editingId}`, shiftData);
                setSuccess("Shift updated successfully!");
            } else {
                await API.post("/shifts", shiftData);
                setSuccess("Shift created successfully!");
            }

            resetForm();
            await fetchShifts();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save shift."
            );
        }
    };

    // Start editing
    const handleEdit = (shift) => {
        setError("");
        setSuccess("");
        setEditingId(shift._id);

        setForm({
            title: shift.title,
            description: shift.description || "",
            startAt: formatDateForInput(shift.startAt),
            endAt: formatDateForInput(shift.endAt)
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Delete shift
    const handleDelete = async (shiftId) => {
        console.log("Delete button clicked:", shiftId);

        const confirmed = window.confirm(
            "Are you sure you want to delete this shift?"
        );

        console.log("Confirmation result:", confirmed);

        if (!confirmed) {
            console.log("Shift deletion cancelled.");
            return;
        }

        setError("");
        setSuccess("");

        try {
            const response = await API.delete(`/shifts/${shiftId}`);

            setSuccess(
                response.data.message || "Shift deleted successfully!"
            );

            if (editingId === shiftId) {
                resetForm();
            }

            await fetchShifts();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete shift."
            );
        }
    };

    return (
        <>
            <ManagerNavbar />

            <div
                style={{
                    maxWidth: "1000px",
                    margin: "auto",
                    padding: "30px"
                }}
            >
                <h1>Shift Management</h1>

                <h2>
                    {editingId ? "Edit Shift" : "Create New Shift"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Shift Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Example: Morning Shift"
                            value={form.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Enter shift description"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Start Date and Time</label>
                        <input
                            type="datetime-local"
                            name="startAt"
                            value={form.startAt}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label>End Date and Time</label>
                        <input
                            type="datetime-local"
                            name="endAt"
                            value={form.endAt}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit">
                        {editingId ? "Update Shift" : "Create Shift"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            onClick={resetForm}
                            style={{ marginLeft: "10px" }}
                        >
                            Cancel Edit
                        </button>
                    )}
                </form>

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

                {success && (
                    <p style={{ color: "green" }}>{success}</p>
                )}

                <hr />

                <h2>All Available Shifts</h2>

                {loading && <p>Loading shifts...</p>}

                {!loading && shifts.length === 0 && (
                    <p>No shifts available.</p>
                )}

                {!loading && shifts.map((shift) => (
                    <div
                        key={shift._id}
                        style={{
                            border: "1px solid #ccc",
                            borderRadius: "10px",
                            padding: "15px",
                            marginBottom: "15px"
                        }}
                    >
                        <h3>{shift.title}</h3>

                        <p>
                            {shift.description || "No description"}
                        </p>

                        <p>
                            <strong>Start:</strong>{" "}
                            {new Date(shift.startAt).toLocaleString("en-IN")}
                        </p>

                        <p>
                            <strong>End:</strong>{" "}
                            {new Date(shift.endAt).toLocaleString("en-IN")}
                        </p>

                        <button
                            type="button"
                            onClick={() => handleEdit(shift)}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => handleDelete(shift._id)}
                            style={{ marginLeft: "10px" }}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}

export default ShiftManagement;
