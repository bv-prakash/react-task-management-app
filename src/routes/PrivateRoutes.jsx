import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const PrivateRoutes = () => {
    const {state} = useAuth();
  return (
        state.isAuthenticated ? (<Outlet />) : (<Navigate to="/" replace />)
  )
}

export default PrivateRoutes