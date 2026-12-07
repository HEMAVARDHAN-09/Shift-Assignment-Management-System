
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import {
    AuthProvider,
    useAuth
} from "./context/AuthContext";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StaffDashboard from "./pages/StaffDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import ShiftManagement from "./pages/ShiftManagement";
import AssignmentManagement from "./pages/AssignmentManagement";

// Protected Route
function ProtectedRoute({ children, allowedRole }) {
    const { user, token } = useAuth();

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        return <Navigate to="/" replace />;
    }

    return children;
}

// Application Routes
function AppRoutes() {
    const { user, token } = useAuth();

    return (
        <Routes>

            {/* Home Page */}
            <Route
                path="/"
                element={
                    token && user
                        ? (
                            <Navigate
                                to={
                                    user.role === "MANAGER"
                                        ? "/manager"
                                        : "/staff"
                                }
                                replace
                            />
                        )
                        : <Home />
                }
            />

            {/* Authentication */}
            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            {/* Manager Dashboard */}
            <Route
                path="/manager"
                element={
                    <ProtectedRoute allowedRole="MANAGER">
                        <ManagerDashboard />
                    </ProtectedRoute>
                }
            />

            {/* Manager Shift Management */}
            <Route
                path="/manager/shifts"
                element={
                    <ProtectedRoute allowedRole="MANAGER">
                        <ShiftManagement />
                    </ProtectedRoute>
                }
            />

            {/* Manager Assignment Management */}
            <Route
                path="/manager/assignments"
                element={
                    <ProtectedRoute allowedRole="MANAGER">
                        <AssignmentManagement />
                    </ProtectedRoute>
                }
            />

            {/* Staff Dashboard */}
            <Route
                path="/staff"
                element={
                    <ProtectedRoute allowedRole="STAFF">
                        <StaffDashboard />
                    </ProtectedRoute>
                }
            />

            {/* Invalid URL */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    );
}

// Main App
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
