import { Link } from "react-router-dom"
export function NotFound() {
    return <div className="text-center py-8">
        <header className="text-xl font-semibold">This Page is Not Found</header>
        <Link to={"/"} className="text-sm hover:underline">Back to Home</Link>
    </div>
}