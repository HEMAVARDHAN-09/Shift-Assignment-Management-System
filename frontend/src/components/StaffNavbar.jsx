
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function StaffNavbar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav style={styles.navbar}>
            <h2 style={styles.logo}>SHIFT FLOW</h2>

            <div style={styles.links}>
                <Link to="/staff" style={styles.link}>
                    Dashboard
                </Link>

                <button
                    onClick={handleLogout}
                    style={styles.button}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}

const styles = {
    navbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#172554",
        color: "white",
        flexWrap: "wrap",
        gap: "15px"
    },
    logo: {
        margin: 0,
        color: "white"
    },
    links: {
        display: "flex",
        alignItems: "center",
        gap: "25px"
    },
    link: {
        color: "white",
        textDecoration: "none",
        fontWeight: "bold"
    },
    button: {
        backgroundColor: "#dc2626",
        color: "white",
        border: "none",
        padding: "9px 18px",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold"
    }
};

export default StaffNavbar;
