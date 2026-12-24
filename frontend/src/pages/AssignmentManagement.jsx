
import { useEffect, useState } from "react";
import API from "../api/axios";
import ManagerNavbar from "../components/ManagerNavbar";

function AssignmentManagement() {
    const [staff, setStaff] = useState([]);
    const [shifts, setShifts] = useState([]);
    const [assignments, setAssignments] = useState([]);

    const [staffId, setStaffId] = useState("");
    const [shiftId, setShiftId] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch staff, shifts and assignments
    const fetchData = async () => {
        try {
            const [
                staffResponse,
                shiftResponse,
                assignmentResponse
            ] = await Promise.all([
                API.get("/users/staff"),
                API.get("/shifts"),
                API.get("/assignments/all")
            ]);

            setStaff(staffResponse.data.staff || []);

            setShifts(
                shiftResponse.data.shifts ||
                shiftResponse.data ||
                []
            );

            setAssignments(
                assignmentResponse.data.assignments || []
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load assignment details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Assign shift to staff
    const handleAssign = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!staffId || !shiftId) {
            setError("Please select both staff and shift.");
            return;
        }

        try {
            const response = await API.post(
                "/assignments/assign",
                { staffId, shiftId }
            );

            setSuccess(
                response.data.message ||
                "Shift assigned successfully!"
            );

            setStaffId("");
            setShiftId("");

            await fetchData();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to assign shift."
            );
        }
    };

    // Cancel assignment
    const handleCancel = async (assignmentId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this assignment?"
        );

        if (!confirmCancel) return;

        setError("");
        setSuccess("");

        try {
            const response = await API.put(
                `/assignments/${assignmentId}/cancel`
            );

            setSuccess(
                response.data.message ||
                "Assignment cancelled successfully!"
            );

            await fetchData();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to cancel assignment."
            );
        }
    };

    // Format date and time
    const formatDate = (date) =>
        new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });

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
                <h1>Assignment Management</h1>

                {loading ? (
                    <p>Loading assignment details...</p>
                ) : (
                    <>
                        <h2>Assign Shift to Staff</h2>

                        <form onSubmit={handleAssign}>
                            <div>
                                <label>Select Staff Member</label>

                                <select
                                    value={staffId}
                                    onChange={(e) =>
                                        setStaffId(e.target.value)
                                    }
                                    required
                                >
                                    <option value="">
                                        Choose Staff
                                    </option>

                                    {staff.map((member) => (
                                        <option
                                            key={member._id}
                                            value={member._id}
                                        >
                                            {member.name} ({member.email})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Select Shift</label>

                                <select
                                    value={shiftId}
                                    onChange={(e) =>
                                        setShiftId(e.target.value)
                                    }
                                    required
                                >
                                    <option value="">
                                        Choose Shift
                                    </option>

                                    {shifts.map((shift) => (
                                        <option
                                            key={shift._id}
                                            value={shift._id}
                                        >
                                            {shift.title} - {formatDate(shift.startAt)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button type="submit">
                                Assign Shift
                            </button>
                        </form>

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

                        <h2>All Staff Assignments</h2>

                        <p>
                            Total Assignments: {assignments.length}
                        </p>

                        {assignments.length === 0 && (
                            <p>No assignments available.</p>
                        )}

                        {assignments.map((assignment) => {
                            const branch =
                                assignment.staff?.branch ||
                                assignment.branch ||
                                assignment.shift?.branch;

                            const department =
                                assignment.staff?.department ||
                                assignment.shift?.department;

                            return (
                                <div
                                    key={assignment._id}
                                    style={{
                                        border: "1px solid #ccc",
                                        borderRadius: "10px",
                                        padding: "15px",
                                        marginBottom: "15px",
                                        backgroundColor: "#fff"
                                    }}
                                >
                                    <p>
                                        <strong>Shift Title:</strong>{" "}
                                        {assignment.shift?.title || "Not available"}
                                    </p>

                                    <p>
                                        <strong>Staff:</strong>{" "}
                                        {assignment.staff?.name || "Unknown"}
                                    </p>

                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {assignment.staff?.email || "Unknown"}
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

                                    {assignment.status === "ASSIGNED" && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleCancel(assignment._id)
                                            }
                                            style={{
                                                backgroundColor: "#dc2626",
                                                color: "white",
                                                border: "none",
                                                padding: "10px 16px",
                                                borderRadius: "6px",
                                                cursor: "pointer",
                                                marginTop: "8px"
                                            }}
                                        >
                                            Cancel Assignment
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </>
                )}
            </div>
        </>
    );
}

export default AssignmentManagement;
