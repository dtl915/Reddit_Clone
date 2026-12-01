import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export function AuthLink() {
    const { user, status, logout } = useAuth();
    const navigate = useNavigate();
    if (user === null && status === "loading") {
        return null;
    }
    if (user === null) {
        return <Link to={"/auth/login"} className="text-sm hover:underline">Sign In</Link>;
    }
    return <>
        <Link to={"/auth/me"} className="text-sm hover:underline">{user.username}</Link>
        <button onClick={() => {
            logout();
            navigate("/");
        }} className="text-sm px-3 py-1 rounded border hover:bg-gray-100">logout</button>
    </>;

}