import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import LogoutButton from "./LogoutButton";

const Navbar = () => {
    const { state } = useAuth();

    return (
        <nav className="container mx-auto flex items-center justify-between py-4 px-6 flex-wrap gap-4">
            <div>
                <Link to="/" className="text-2xl font-medium">
                    Gurung
                </Link>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 ">
                {state.isAuthenticated && (
                    <>
                        <Link to="/dashboard" className="text-gray-700 hover:text-black font-medium text-sm uppercase">
                            Dashboard
                        </Link>
                        <Link to="/tasks" className="text-gray-700 hover:text-black font-medium text-sm uppercase">
                            Tasks
                        </Link>
                        <Link to="/profile" className="text-gray-700 hover:text-black font-medium text-sm uppercase">
                            Profile
                        </Link>
                    </>
                )}
                <Link to="/about" className="text-gray-700 hover:text-black font-medium text-sm uppercase">
                    About
                </Link>

                {state.isAuthenticated && (
                    <LogoutButton style={`text-gray-700 hover:text-black font-medium text-sm uppercase cursor-pointer`} />
                )}

                {!state.isAuthenticated && (
                    <>
                        <Link to="/login" className="text-gray-700 hover:text-black font-medium text-sm uppercase">
                            Login
                        </Link>
                        <Link to="/register" className="text-gray-700 hover:text-black font-medium text-sm uppercase">
                            Register
                        </Link>
                    </>

                )}
            </div>
        </nav>
    )
}

export default Navbar