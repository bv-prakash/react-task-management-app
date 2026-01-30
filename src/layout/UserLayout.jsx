import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"

const UserLayout = () => {
    return (
        <>
            <header className="shadow-lg">
                <Navbar />
            </header>
            <main>
                <Outlet />
            </main>
        </>
    )
}

export default UserLayout