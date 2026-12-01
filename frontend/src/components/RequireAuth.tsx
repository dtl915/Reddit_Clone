import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../auth/useAuth"
import { Outlet } from "react-router-dom";
export function RequireAuth() {
    const { user, status } = useAuth()
    const location = useLocation();
    if (status === "loading") {
        return null;
    }
    if (user === null) {
        return <Navigate to={"/auth/login"} replace={true} state={{ from: location.pathname }} />;
    }

    return <Outlet />;
}