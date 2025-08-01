import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";

const ForgotPasswordPage = () => {
	useEffect(() => {
		console.log("Component Mounted");
	}, []);

	const { isloading, forgotPassword, error, isSubmitted } = useAuthStore()

	const [email, setEmail] = useState("")
	function handleEmailChange(e) {
		setEmail(e.target.value)
	}
	async function handleSubmit(e) {
		e.preventDefault()
		try {
			await forgotPassword(email)
			console.log("isSubmitted", isSubmitted)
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
			<h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>

			{!isSubmitted ? (
				<form className="space-y-4" onSubmit={handleSubmit}>
					<p className="text-white/80 text-center text-sm mb-4">
						Enter your email and we’ll send a reset link.
					</p>
					<input
						type="email"
						placeholder="Email Address"
						className="w-full p-3 rounded-lg bg-white/10 placeholder-white/70 text-white focus:outline-none"
						value={email}
						onChange={handleEmailChange}
					/>
					{error && <p className="text-red-400 text-sm mt-1">{error}</p>}
					<button
						type="submit"
						className="w-full mt-2 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition"
						disabled={isloading}
					>
						{isloading ? <Loader className="w-5 h-5 animate-spin mx-auto text-white" /> : "Send Reset Link"}
					</button>
				</form>
			) : (
				<div className="text-center space-y-4">
					<div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto">
						<Mail className="h-6 w-6 text-pink-300" />
					</div>

					<p className="text-white/80 text-sm">
						If an account exists for this email, a reset link will be sent shortly.
					</p>
				</div>

			)}

			<div className="mt-6 text-center text-sm">
				<Link to="/login" className="text-pink-300 hover:underline">
					Back to Login
				</Link>
			</div>
		</motion.div>
	);
};

export default ForgotPasswordPage;
