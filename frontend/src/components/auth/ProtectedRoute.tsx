import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Spinner } from "../ui/Spinner";

export default function ProtectedRoute({
    children,
}: {
    children: React.ReactNode;
}) {
    const token = localStorage.getItem("token");
    const { loading } = useAuth();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[var(--bg)]">
                <Spinner label="Loading your account..." />
            </div>
        );
    }

    return <>{children}</>;
}
