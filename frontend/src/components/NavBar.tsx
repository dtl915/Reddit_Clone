import { Link, useLocation } from "react-router-dom";
import { AuthLink } from "./AuthLink";

export function NavBar() {
    const location = useLocation();
    return <nav className="flex items-center justify-between px-4 py-3 border-b">
        <Link to={"/"} className="text-lg font-semibold">Home</Link>
        <div className="flex items-center gap-4">
            <Link to={"/submit/post"} state={{ from: location.pathname }}>New Post</Link>
            <AuthLink />
        </div>
    </nav>;

}