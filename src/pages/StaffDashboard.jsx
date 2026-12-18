
import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import StaffNavbar from "../components/StaffNavbar";

function StaffDashboard() {
    const { user } = useAuth();

    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch staff assignments
    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const response = await API.get("/assignments/my");
                setAssignments(response.data.assignments || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load your shifts."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAssignments();
    }, []);

    // Format date and time
    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    return (
        <>
            <StaffNavbar />

            <div
                style={{
                    maxWidth: "1100px",
                    margin: "auto",
                    padding: "30px"
                }}
            >
                <h1>Staff Dashboard</h1>

                <p>Welcome, {user?.name}!</p>

                <hr />

                <h2>My Work Overview</h2>

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        flexWrap: "wrap"
                    }}
                >
                    <div
                        style={{
                            border: "1px solid #ccc",
                            borderRadius: "10px",
                            padding: "20px",
                            minWidth: "150px"
                        }}
                    >
                        <h3>Total Assigned Shifts</h3>
                        <h2>{assignments.length}</h2>
                    </div>
                </div>

                <hr />

                <h2>My Assigned Shifts</h2>

                {loading && <p>Loading your shifts...</p>}

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

                {!loading && !error && assignments.length === 0 && (
                    <p>You don't have any assigned shifts yet.</p>
                )}

                {!loading && !error && assignments.map((assignment) => {
                    const branch =
                        assignment.branch ||
                        assignment.shift?.branch;

                    const department =
                        assignment.shift?.department;

                    return (
                        <div
                            key={assignment._id}
                            style={{
                                border: "1px solid #ccc",
                                borderRadius: "10px",
                                padding: "20px",
                                marginBottom: "15px"
                            }}
                        >
                            <h3>
                                Shift Title: {assignment.shift?.title || "Shift"}
                            </h3>

                            <p>
                                {assignment.shift?.description || "No description"}
                            </p>

                            <p>
                                <strong>Branch:</strong>{" "}
                                {branch?.name || "Not assigned"}
                            </p>

                            <p>
                                <strong>Branch City:</strong>{" "}
                                {branch?.city || "Not available"}
                            </p>

                            <p>
                                <strong>Department:</strong>{" "}
                                {department?.name || "Not assigned"}
                            </p>

                            <p>
                                <strong>Start:</strong>{" "}
                                {formatDate(assignment.startAt)}
                            </p>

                            <p>
                                <strong>End:</strong>{" "}
                                {formatDate(assignment.endAt)}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                {assignment.status}
                            </p>
                        </div>
                    );
                })}
            </div>
        </>
    );
}

export default StaffDashboard;
