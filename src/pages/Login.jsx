
import { useState } from "react";
import {
    Link,
    useNavigate,
    useSearchParams
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { login, logout } = useAuth();

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const selectedRole = searchParams.get("role")?.toUpperCase();

    const validRole = ["STAFF", "MANAGER"].includes(selectedRole)
        ? selectedRole
        : null;

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const user = await login(email, password);

            // Verify selected portal and account role
            if (validRole && user.role !== validRole) {
                logout();

                setError(
                    `Access denied! This account is not registered as ${validRole}. Please use the correct login portal.`
                );

                return;
            }

            // Redirect according to actual account role
            if (user.role === "MANAGER") {
                navigate("/manager");
            } else if (user.role === "STAFF") {
                navigate("/staff");
            } else {
                logout();
                setError("Invalid account role.");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your email and password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>
                    SHIFT <span>FLOW</span>
                </h1>

                <p className="auth-subtitle">
                    Shift Assignment Management System
                </p>

                <h2>
                    {validRole === "MANAGER"
                        ? "Manager Login"
                        : validRole === "STAFF"
                            ? "Staff Login"
                            : "Welcome Back"}
                </h2>

                <p>
                    {validRole === "MANAGER"
                        ? "Login to access the Manager Dashboard"
                        : validRole === "STAFF"
                            ? "Login to view your assigned shifts"
                            : "Login to access your dashboard"}
                </p>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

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
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                {validRole !== "MANAGER" && (
                    <p className="auth-footer">
                        Don't have an account?{" "}
                        <Link to="/register">
                            Register
                        </Link>
                    </p>
                )}

                <p className="auth-footer">
                    <Link to="/">
                        Back to Home
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
