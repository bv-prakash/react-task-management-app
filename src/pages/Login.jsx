import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const { dispatch } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const userCred = { name: 'Prakash Gurung', email: 'gurung@example.com', password: 'gurung@123' }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (userCred && userCred.email === formData.email && userCred.password === formData.password) {
            localStorage.setItem("user", JSON.stringify(userCred));
            dispatch({ type: "LOGIN", payload: formData });
            navigate("/dashboard", { replace: true });
        } else {
            alert('invalida credential');
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    return (
        <div className="w-full mf:w-1/2 flex flex-col justify-center items-center p-8 md:p-12">
            <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm">
                <h2 className="text-2xl font-bold text-center mb-6">Hey There!</h2>
                <p className="text-center mb-6">
                    Enter your username and password to Login
                </p>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                        Email
                    </label>
                    <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Enter your email address" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-semibold mb-2">
                        Password
                    </label>
                    <input id="password" name="password" type="password" value={formData.password} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Enter your password" autoComplete="current password" required />
                </div>
                <button type="submit" className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition">Sign in</button>
                <p className="mt-6 text-center text-sm">email: gurung@example.com</p>
                <p className="mt-2 text-center text-sm">password: gurung@123</p>

                <p className="mt-6 text-center text-sm">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-blue-500">Register</Link>
                </p>
            </form>
        </div>
    )
}

export default Login
