
import { useEffect, useState } from "react";
import API from "../api/axios";
import ManagerNavbar from "../components/ManagerNavbar";

function ShiftManagement() {
    const [shifts, setShifts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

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

            setShifts(
                response.data.shifts ||
                response.data ||
                []
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load shifts."
            );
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

    // Create new shift
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (new Date(form.endAt) <= new Date(form.startAt)) {
            setError("End time must be after start time.");
            return;
        }

        try {
            await API.post("/shifts", {
                title: form.title,
                description: form.description,
                startAt: new Date(form.startAt).toISOString(),
                endAt: new Date(form.endAt).toISOString()
            });

            setSuccess("Shift created successfully!");

            setForm({
                title: "",
                description: "",
                startAt: "",
                endAt: ""
            });

            await fetchShifts();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to create shift."
            );
        }
    };

    return (
        <>
            {/* Manager Navigation Bar */}
            <ManagerNavbar />

            <div
                style={{
                    maxWidth: "1000px",
                    margin: "auto",
                    padding: "30px"
                }}
            >
                <h1>Shift Management</h1>

                <h2>Create New Shift</h2>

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
                        Create Shift
                    </button>

                </form>

                {/* Error and Success Messages */}
                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                {success && (
                    <p style={{ color: "green" }}>
                        {success}
                    </p>
                )}

                <hr />

                <h2>All Available Shifts</h2>

                {loading && (
                    <p>Loading shifts...</p>
                )}

                {!loading && shifts.length === 0 && (
                    <p>No shifts available.</p>
                )}

                {/* Display Shifts */}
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
                            {new Date(
                                shift.startAt
                            ).toLocaleString("en-IN")}
                        </p>

                        <p>
                            <strong>End:</strong>{" "}
                            {new Date(
                                shift.endAt
                            ).toLocaleString("en-IN")}
                        </p>
                    </div>
                ))}

            </div>
        </>
    );
}

export default ShiftManagement;
