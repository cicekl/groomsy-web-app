import { Navigate } from "react-router-dom";
import ClientDashboard from "./Client/ClientDashboard";
import { useAuth } from "../context/AuthContext";
import SalonDashboard from "./Salon/SalonDashboard";

export default function Dashboard() {
        const { user } = useAuth();

    if(!user) {
        return <Navigate to="/" replace />
    }

    if(user.userRole === "CLIENT") {
        return <ClientDashboard user={user} />
    }

    if (
    user.userRole === "SERVICE_PROVIDER" ||
    user.userRole === "EMPLOYEE"
    ) {
        return <SalonDashboard user={user} />;
    }

    return <Navigate to="/" replace />;
}