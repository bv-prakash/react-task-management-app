import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const PublicRoutes = () => {
  const {state} = useAuth();

  return !state.isAuthenticated ? (<Outlet />) : (<Navigate to='/' replace />)
}

export default PublicRoutes