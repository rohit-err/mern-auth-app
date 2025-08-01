import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Loader } from "lucide-react"
import { useAuthStore } from "../store/authStore";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login, isLoading, error, isAuthenticated, user } = useAuthStore()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await login(email, password)
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md text-white"
        >
            <h2 className="text-2xl font-bold mb-6 text-center">Welcome Back</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
                />
                {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                <div className="text-right text-sm text-white/70">
                    <Link to={"/forgot-password"} className="hover:underline">Forgot password?</Link>
                </div>

                <button
                    type="submit"
                    className="w-full mt-2 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition"
                    disabled={isLoading}
                >
                    {isLoading ? <Loader className="w-5 h-5 animate-spin mx-auto text-white" /> : "Login"}
                </button>

            </form>

            <p className="text-center mt-4 text-sm">
                Don’t have an account?{" "}
                <Link to={"/signup"} className="text-pink-300 hover:underline">
                    Sign up
                </Link>
            </p>
        </motion.div>
    );
};

export default LoginPage;
