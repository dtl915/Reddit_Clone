import { Outlet, useLocation } from "react-router-dom";
import { NavBar } from "./NavBar";
import { ErrorBoundary } from "react-error-boundary";
import type { FallbackProps } from "react-error-boundary";
export function Layout() {
    const location = useLocation();
    return <>
        <NavBar />
        <main className="max-w-3xl mx-auto p-4">
            <ErrorBoundary FallbackComponent={FallBack} resetKeys={[location.pathname]} onError={(error) => console.error(error)}>
                <Outlet />
            </ErrorBoundary>

        </main>
    </>
}

function FallBack({ resetErrorBoundary }: FallbackProps) {
    return <div>
        <div>Something went wrong...</div>
        <button onClick={() => resetErrorBoundary()}>Try again</button>
    </div>
}