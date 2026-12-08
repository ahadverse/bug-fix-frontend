import { Navigate } from "react-router-dom";

export default function AdminRoute({ children, me }) {
    if (!me) return <div className="flex justify-center py-12"><span className="loading loading-spinner loading-lg"></span></div>; // me loading থাকলে কিছু রেন্ডার না
    if (me.role !== "admin") return <Navigate to="/student" replace />;
    return children;
}
