
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home-page">

            {/* Navigation Bar */}
            <nav className="home-navbar">
                <Link to="/" className="home-logo">
                    SHIFT<span>FLOW</span>
                </Link>

                <div className="home-nav-links">
                    <Link to="/login?role=STAFF">
                        Staff Login
                    </Link>

                    <Link to="/login?role=MANAGER">
                        Manager Login
                    </Link>

                    <Link
                        to="/register"
                        className="register-nav"
                    >
                        Register
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="home-hero">
                <div className="hero-content">

                    <p className="hero-tag">
                        EMPLOYEE SCHEDULING PORTAL
                    </p>

                    <h1>
                        Smart Shift Management.
                        <span>
                            {" "}Better Workforce Planning.
                        </span>
                    </h1>

                    <p className="hero-description">
                        A centralized platform to manage employee
                        schedules, organize work shifts and simplify
                        workforce management.
                    </p>

                    <div className="hero-buttons">
                        <Link
                            to="/login?role=STAFF"
                            className="primary-button"
                        >
                            Staff Login
                        </Link>

                        <Link
                            to="/register"
                            className="secondary-button"
                        >
                            Create Staff Account
                        </Link>
                    </div>

                </div>
            </section>

            {/* Portal Selection */}
            <section className="login-section">

                <h2>Choose Your Portal</h2>

                <p className="section-description">
                    Select your account type to continue.
                </p>

                <div className="portal-cards">

                    {/* Staff Portal */}
                    <div className="portal-card">

                        <div className="portal-icon">
                            👨‍💼
                        </div>

                        <h3>Staff Portal</h3>

                        <p>
                            View your assigned shifts, check
                            working hours and manage your schedule.
                        </p>

                        <Link
                            to="/login?role=STAFF"
                            className="portal-button"
                        >
                            Staff Login
                        </Link>

                        <Link
                            to="/register"
                            className="portal-register"
                        >
                            New staff? Register here
                        </Link>

                    </div>

                    {/* Manager Portal */}
                    <div className="portal-card manager-card">

                        <div className="portal-icon">
                            🛡️
                        </div>

                        <h3>Manager Portal</h3>

                        <p>
                            Manage employees, create shifts,
                            assign work and monitor staff schedules.
                        </p>

                        <Link
                            to="/login?role=MANAGER"
                            className="portal-button"
                        >
                            Manager Login
                        </Link>

                    </div>

                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">

                <h2>Platform Features</h2>

                <div className="features-grid">

                    <div className="feature-card">
                        <h3>Shift Management</h3>
                        <p>
                            Create and organize employee shifts.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Staff Assignment</h3>
                        <p>
                            Assign shifts to registered employees.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Schedule Tracking</h3>
                        <p>
                            View assigned shifts and working hours.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Secure Access</h3>
                        <p>
                            Role-based access for staff and managers.
                        </p>
                    </div>

                </div>

            </section>

            {/* Footer */}
            <footer className="home-footer">
                <p>
                    © 2026 SHIFT FLOW | Shift Assignment
                    Management System
                </p>
            </footer>

        </div>
    );
}

export default Home;
