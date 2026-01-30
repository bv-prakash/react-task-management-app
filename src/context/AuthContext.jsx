import { createContext, useReducer, useContext } from "react"
import { authReducer, initialAuthState } from "../reducers/authReducers";

const UserAuth = createContext();

const AuthContext = ({ children }) => {
    const [state, dispatch] = useReducer(
        authReducer,
        undefined,
        () => {
            const user = JSON.parse(localStorage.getItem('user'));
            if (user) return { user, isAuthenticated: true };
            return initialAuthState;
        }
    );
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