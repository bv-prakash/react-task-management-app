import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LogoutButton = ({style}) => {
  const navigate = useNavigate();
  const {dispatch} = useAuth();

     const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        navigate('/about');
        localStorage.removeItem("user");
    }

  return (
    <button
      onClick={handleLogout}
      className={style}
  >
      Logout
  </button>
  )
}

export default LogoutButton