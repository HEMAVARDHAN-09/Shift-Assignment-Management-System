
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";
import "./Auth.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [branches, setBranches] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [branch, setBranch] = useState("");
    const [department, setDepartment] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    // Load branches
    useEffect(() => {
        const fetchBranches = async () => {
            try {
                const response = await API.get("/branches");
                setBranches(response.data.branches || []);
            } catch (err) {
                setError("Unable to load branches.");
            }
        };

        fetchBranches();
    }, []);

    // Load departments when branch changes
    const handleBranchChange = async (e) => {
        const branchId = e.target.value;

        setBranch(branchId);
        setDepartment("");
        setDepartments([]);
        setError("");

        if (!branchId) return;

        try {
            const response = await API.get(
                `/branches/${branchId}/departments`
            );

            setDepartments(response.data.departments || []);
        } catch (err) {
            setError("Unable to load departments.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await register(
                name,
                email,
                password,
                branch,
                department
            );

            setSuccess(
                "Registration successful! Redirecting to login..."
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Shift Assignment</h1>
                <p className="auth-subtitle">Management System</p>

                <h2>Create Account</h2>
                <p>Register as a staff member</p>

                {error && <div className="auth-error">{error}</div>}

                {success && (
                    <div className="auth-success">{success}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <label>Full Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Minimum 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength="6"
                        required
                    />

                    <label>Branch</label>
                    <select
                        value={branch}
                        onChange={handleBranchChange}
                        required
                    >
                        <option value="">Select Branch</option>

                        {branches.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.name} - {item.city}
                            </option>
                        ))}
                    </select>

                    <label>Department</label>
                    <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        disabled={!branch}
                        required
                    >
                        <option value="">Select Department</option>

                        {departments.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.name}
                            </option>
                        ))}
                    </select>

                    <button
                        type="submit"
                        disabled={loading || !branch || !department}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
