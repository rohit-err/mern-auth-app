import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { Lock, Loader } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ResetPasswordPage = () => {
    const navigate = useNavigate()
    const { token } = useParams()
    const { isLoading, resetPassword, error } = useAuthStore()
    const [password, setPassword] = useState("")
    const [password1, setPassword1] = useState("")
    async function handleSubmit(e) {
        e.preventDefault()
        if (password != password) {
            alert("Passwords do not match")
            return
        }
        try {
            await resetPassword(token, password)
            toast.success("Password reset successful! Redirecting to login...");
            setTimeout(() => navigate("/login"), 2000);
        } catch (error) {
            toast.error(error.message || "Error resetting password")
        }
    }
    function handlePasswordChange(e) {
        setPassword(e.target.value)
    }
    function handlePassword1Change(e) {
        setPassword1(e.target.value)
    }
    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md text-white"
        >
            <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 w-5 h-5" />
                    <input
                        type="password"
                        placeholder="New Password"
                        className="w-full pl-10 p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
                        value={password}
                        onChange={handlePasswordChange}
                    />
                </div>

                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 w-5 h-5" />
                    <input
                        type="password"
                        placeholder="Confirm New Password"
                        className="w-full pl-10 p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
                        value={password1}
                        onChange={handlePassword1Change}
                    />
                </div>
                {error && <p className="text-red-400 text-sm mt-2">
                    Passwords do not match. Please try again.
                </p>}

                <button
                    type="submit"
                    className="w-full mt-2 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition"
                    disabled={isLoading}
                >
                    {isLoading ? <Loader className="w-5 h-5 animate-spin mx-auto text-white" /> : "Set New Password"}
                </button>
            </form>
        </motion.div>
    );
};

export default ResetPasswordPage;
