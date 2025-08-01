import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { useAuthStore } from "../store/authStore";
import { Loader } from "lucide-react";

const SignUpPage = () => {
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")
    const [name, setName] = useState("")
    const [passStrength, setPassStrength] = useState("Very Weak")
    const hasUppercase = /[A-Z]/
    const hasLowercase = /[a-z]/
    const hasNumber = /[0-9]/
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>_\-\\[\];'/+=~`]/
    const { signup, isLoading, error, isAuthenticated, checkAuth, user } = useAuthStore()
    const navigate = useNavigate()
    useEffect(() => {
        if (isAuthenticated && user?.isVerified) {
            navigate("/")
        }
    }, [isAuthenticated, user])

    const handleEmailChange = (e) => {
        setEmail(e.target.value)
    }
    const handleNameChange = (e) => {
        setName(e.target.value)
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log(email)
        console.log(name)
        console.log(password)
        try {
            await signup(email, name, password)
            navigate("/verify-email")
        } catch (error) {
            console.log(error)
        }

    }
    const handlePasswordChange = (e) => {
        const value = e.target.value
        setPassword(value)
        let score = 0;
        if (value.length >= 8) score++;
        if (hasUppercase.test(value)) score++;
        if (hasLowercase.test(value)) score++;
        if (hasNumber.test(value)) score++;
        if (hasSpecialChar.test(value)) score++;

        if (score <= 1) {
            setPassStrength("Very Weak")
            return
        }
        else if (score === 2) {
            setPassStrength("Weak")
            return
        }
        else if (score === 3) {
            setPassStrength("Fair")
            return
        }
        else if (score === 4) {
            setPassStrength("Good")
            return
        }
        else if (score === 5) {
            setPassStrength("Strong")
            return
        }
    }
    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md text-white"
        >
            <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input id="name"
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
                    value={name}
                    onChange={handleNameChange}
                />
                <input id="email"
                    type="email"
                    placeholder="Email Address"
                    className="w-full p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
                    value={email}
                    onChange={handleEmailChange}
                />
                <input id="password"
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
                    value={password}
                    onChange={handlePasswordChange}
                />
                {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                <div id="strength" className="mt-1 text-sm text-white/80">
                    Password strength: <span className="text-red-400">{passStrength}</span>

                </div>
                <ul className="text-xs text-white/70 space-y-1">
                    <li>{password.length < 8 ? "✘" : "✔"} At least 8 characters</li>
                    <li>{hasUppercase.test(password) ? "✔" : "✘"} Contains uppercase letter</li>
                    <li>{hasLowercase.test(password) ? "✔" : "✘"} Contains lowercase letter</li>
                    <li>{hasNumber.test(password) ? "✔" : "✘"} Contains number</li>
                    <li>{hasSpecialChar.test(password) ? "✔" : "✘"} Contains special character</li>
                </ul>

                <button
                    type="submit"
                    className="w-full mt-4 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition"
                    disabled={isLoading}
                >
                    {isLoading ? <Loader className="w-5 h-5 animate-spin mx-auto text-white" /> : "Sign Up"}
                </button>
            </form>

            <p className="text-center mt-4 text-sm">
                Already have an account?{" "}
                <Link to={"/login"} className="text-pink-300 hover:underline">
                    Log in
                </Link>
            </p>
        </motion.div>
    );
};

export default SignUpPage;
