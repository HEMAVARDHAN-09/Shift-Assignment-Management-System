
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ManagerNavbar from "../components/ManagerNavbar";
import "./ManagerDashboard.css";

function ManagerDashboard() {
    const { user } = useAuth();

    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStaff = async () => {
            try {
                const response = await API.get("/users/staff");
                setStaff(response.data.staff || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load staff details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStaff();
    }, []);

    return (
        <div className="manager-dashboard-page">
            <ManagerNavbar />

            <main className="manager-dashboard-container">

                {/* Welcome Section */}
                <section className="manager-welcome">
                    <div>
                        <p className="manager-label">
                            WORKFORCE MANAGEMENT
                        </p>

                        <h1>Manager Dashboard</h1>

                        <p>
                            Welcome back, <strong>{user?.name}</strong>!
                            Here's your workforce overview.
                        </p>
                    </div>
                </section>

                {/* Overview */}
                <section className="manager-overview">
                    <div className="section-heading">
                        <h2>Dashboard Overview</h2>
                        <p>Monitor your workforce at a glance.</p>
                    </div>

                    <div className="manager-stats-grid">
                        <div className="manager-stat-card">
                            <div className="stat-icon">👥</div>

                            <div>
                                <p>Total Staff Members</p>
                                <h2>{loading ? "..." : staff.length}</h2>
                                <span>Registered employees</span>
                            </div>
                        </div>

                        <div className="manager-stat-card">
                            <div className="stat-icon">📅</div>

                            <div>
                                <p>Shift Management</p>
                                <h2>Manage</h2>
                                <span>Create and organize shifts</span>
                            </div>
                        </div>

                        <div className="manager-stat-card">
                            <div className="stat-icon">📋</div>

                            <div>
                                <p>Staff Assignments</p>
                                <h2>Assign</h2>
                                <span>Allocate shifts to employees</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="manager-actions">
                    <div className="section-heading">
                        <h2>Quick Actions</h2>
                        <p>Access your management tools.</p>
                    </div>

                    <div className="manager-action-grid">
                        <Link
                            to="/manager/shifts"
                            className="manager-action-card"
                        >
                            <span className="action-icon">📅</span>
                            <h3>Manage Shifts</h3>
                            <p>
                                Create new shifts and view all available
                                work schedules.
                            </p>
                            <span className="action-link">
                                Open Shift Management →
                            </span>
                        </Link>

                        <Link
                            to="/manager/assignments"
                            className="manager-action-card"
                        >
                            <span className="action-icon">📝</span>
                            <h3>Assign Shifts</h3>
                            <p>
                                Assign available shifts to staff members
                                and monitor assignments.
                            </p>
                            <span className="action-link">
                                Open Assignment Management →
                            </span>
                        </Link>
                    </div>
                </section>

                {/* Staff Details */}
                <section className="manager-staff-section">
                    <div className="section-heading">
                        <h2>Staff Details</h2>
                        <p>View all registered staff members.</p>
                    </div>

                    {loading && (
                        <p className="manager-loading">
                            Loading staff members...
                        </p>
                    )}

                    {error && (
                        <p className="manager-error">{error}</p>
                    )}

                    {!loading && !error && staff.length === 0 && (
                        <div className="manager-empty">
                            <span>👥</span>
                            <h3>No Staff Members Yet</h3>
                            <p>
                                Staff members will appear here after
                                registering.
                            </p>
                        </div>
                    )}

                    {!loading && !error && staff.length > 0 && (
                        <div className="manager-table-wrapper">
                            <table className="manager-staff-table">
                                <thead>
                                    <tr>
                                        <th>S.No</th>
                                        <th>Staff Name</th>
                                        <th>Email Address</th>
                                        <th>Role</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {staff.map((member, index) => (
                                        <tr key={member._id}>
                                            <td>{index + 1}</td>
                                            <td className="staff-name">
                                                {member.name}
                                            </td>
                                            <td>{member.email}</td>
                                            <td>
                                                <span className="staff-role">
                                                    {member.role}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

            </main>

            <footer className="manager-footer">
                © 2026 SHIFT FLOW | Shift Assignment Management System
            </footer>
        </div>
    );
}

export default ManagerDashboard;
