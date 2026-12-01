import { Link } from "react-router-dom";
import { AuthLink } from "./AuthLink";

export function NavBar() {
    return <nav className="flex items-center justify-between px-4 py-3 border-b">
        <Link to={"/"} className="text-lg font-semibold">Home</Link>
        <div className="flex items-center gap-4"><AuthLink /></div>
    </nav>;

}