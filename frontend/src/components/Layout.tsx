import { Outlet } from "react-router-dom"
export function Layout() {
    return <>
        <header>Reddit Clone</header>
        <main>
            <Outlet /> { }
        </main>
    </>
}