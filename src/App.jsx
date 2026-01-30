import { BrowserRouter, Route, Routes } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import UserLayout from "./layout/UserLayout"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Profile from "./pages/Profile"
import About from "./pages/About"
import Dashboard from "./pages/Dashboard"
import Tasks from "./pages/Tasks"
import PrivateRoutes from "./routes/PrivateRoutes"
import PublicRoutes from "./routes/PublicRoutes"
import UnMatchedPage from "./pages/UnMatchedPage"


const App = () => {
    const { state } = useAuth();
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<UserLayout />} >
                    {state.isAuthenticated ? (
                        <Route index element={<Dashboard />} />
                    ) : (
                        <Route index element={<About />} />
                    )}
                    {/* privae routes  */}
                    <Route element={<PrivateRoutes />}>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path='profile' element={<Profile />} />
                        <Route path="tasks" element={<Tasks />} />
                    </Route>
                    <Route element={<PublicRoutes />}>
                        <Route path="login" element={<Login />} />
                        <Route path="register" element={<Register />} />
                    </Route>
                    <Route path='about' element={<About />} />
                    <Route path="*" element={<UnMatchedPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App