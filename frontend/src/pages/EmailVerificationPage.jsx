import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { toast } from 'react-toastify';
const EmailVerificationPage = () => {
    const { verifyEmail, isLoading, error } = useAuthStore()
    const [code, setCode] = useState(["", "", "", "", "", ""]);


    const inputRefs = useRef([]);


    const navigate = useNavigate();


    useEffect(() => {
        if (code.every(d => d !== "")) {
            handleSubmit(new Event('submit'));
        }
    }, [code]);

    const handleChange = (index, value) => {
        const newCode = [...code];

        if (value.length > 1) {
            const pastedCode = value.slice(0, 6).split("");
            for (let i = 0; i < 6; i++) {
                newCode[i] = pastedCode[i] || "";
            }
            setCode(newCode);

            const lastFilledIndex = newCode.findLastIndex((digit) => digit !== "");
            const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5;
            inputRefs.current[focusIndex].focus();
        } else {
            newCode[index] = value;
            setCode(newCode);

            if (value && index < 5) {
                inputRefs.current[index + 1].focus();
            }
        }
    };
    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        const verificationCode = code.join("");
        console.log(verificationCode)
        try {
            await verifyEmail(verificationCode)
            navigate("/")
            toast.success("Email verified successfully")
        } catch (error) {

        }
    };

    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md text-white"
        >
            <h2 className="text-2xl font-bold mb-2 text-center text-white">
                Verify Your Email
            </h2>
            <p className="text-sm text-white/70 text-center mb-6">
                Enter the 6-digit code sent to your email address.
            </p>


            <form onSubmit={handleSubmit}>
                <div className="flex justify-between gap-2 mb-6">
                    {code.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => {
                                inputRefs.current[index] = el;
                            }}
                            type="text"
                            maxLength="6"
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className="w-10 h-12 text-center text-lg rounded-md bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                    ))}
                </div>
                {error && <p className="text-red-400 text-sm mt-1">{error}</p>}


                <button
                    type="submit"
                    className="w-full mt-2 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition"
                    disabled={isLoading || code.some((digit) => !digit)}
                >
                    {isLoading ? "Verifying..." : "Verify Email"}
                </button>
            </form>
        </motion.div>
    );
};

export default EmailVerificationPage;
