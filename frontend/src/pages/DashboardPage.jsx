import { motion } from "framer-motion";
import { LogOut, User, BarChart, Loader } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
const DashboardPage = () => {
    const { logout, isLoading, error } = useAuthStore()

    const navigate = useNavigate()
    async function handleClick() {
        try {
            await logout()
        } catch (error) {
            console.log(error)
        }
    }
    const { user } = useAuthStore()
    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md text-white"
        >
            <motion.h2
                className="text-2xl font-bold mb-6 text-center"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                Your Dashboard
            </motion.h2>

            <div className="space-y-4">
                <motion.div
                    className="bg-white/10 p-4 rounded-xl"
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="flex items-center gap-2 text-lg font-semibold mb-2">
                        <User className="w-5 h-5" /> Profile
                    </div>
                    <p><span className="font-semibold">Name:</span> {user?.name}</p>
                    <p><span className="font-semibold">Email:</span> {user.email}</p>
                </motion.div>

                <motion.div
                    className="bg-white/10 p-4 rounded-xl"
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <div className="flex items-center gap-2 text-lg font-semibold mb-2">
                        <BarChart className="w-5 h-5" /> Account Activity
                    </div>
                    <p><span className="font-semibold">Joined:</span> {new Date(user.createdAt).toLocaleString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</p>
                    <p><span className="font-semibold">Last Login:</span> {new Date(user.lastLogin).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "numeric", minute: "numeric", hour12: true })}</p>

                </motion.div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-4 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                    onClick={handleClick}
                    disabled={isLoading}
                >
                    {!isLoading && "Logout"}
                    {isLoading ? <Loader className="w-5 h-5 animate-spin mx-auto text-white" /> : <LogOut className="w-5 h-5" />}

                </motion.button>
            </div>
        </motion.div>
    );
};

export default DashboardPage;

