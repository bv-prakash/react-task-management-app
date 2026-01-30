import { createContext, useEffect, useReducer, useContext } from "react"
import { authReducer, initialAuthState } from "../reducers/authReducers";

const UserAuth = createContext();

const AuthContext = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialAuthState);
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) dispatch({ type: "LOGIN", payload: user });
    }, [])
    return (
        <UserAuth.Provider value={{ state, dispatch }}>
            {children}
        </UserAuth.Provider>
    )
}

export default AuthContext

export function useAuth() {
    return useContext(UserAuth);
}