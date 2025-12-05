import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
    const token = localStorage.getItem("token"); // SAME KEY USED IN ADMIN LOGIN

    if (!token) {
        return <Navigate to="/admin" replace />;
    }

    return children;
};

export default AdminRoute;
