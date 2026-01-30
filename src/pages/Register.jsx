
import { useState } from "react"
import { Link } from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        console.log("user register Details", { formData });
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
                    Create an Account
                </p>
                <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-semibold mb-2">
                        Name
                    </label>
                    <input id="name" type="text" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Enter your name" />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                        Email
                    </label>
                    <input id="email" type="email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Enter your email address" autoComplete="current-email" />
                </div>
                <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-semibold mb-2">
                        Password
                    </label>
                    <input id="password" type="password" value={formData.password} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Enter your password" autoComplete="current-password" />
                </div>
                <button type="submit" className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition">Sing Up</button>
                <p className="mt-6 text-center text-sm">
                    Have an account?{" "}
                    <Link to="/login" className="text-blue-500">Login</Link>
                </p>
            </form>
        </div>
    )
}

export default Register