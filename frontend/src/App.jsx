import { motion } from "framer-motion";
import { Navigate, Route, Routes } from "react-router-dom";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import EmailVerificationPage from "./pages/EmailVerificationPage"
import { useAuthStore } from "./store/authStore";
import { ToastContainer } from 'react-toastify';
import { Children, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import LoadingSpinner from "./components/LoadingSpinner";
import GitHubFloatButton from "./components/GitHubFloatButton";
function App() {
  const navigate = useNavigate()
  const { isAuthenticated, checkAuth, isCheckingAuth, user } = useAuthStore()
  const RedirectAuthenticatedUser = ({ children }) => {
    const { isAuthenticated, user } = useAuthStore()
    if (isAuthenticated && user.isVerified) {
      return <Navigate to="/" replace />
    }

    return children
  }

  const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, user } = useAuthStore()
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }
    if (!user.isVerified) {
      return <Navigate to="/verify-email" replace />
    }
    return children
  }
  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  if(isCheckingAuth) return <LoadingSpinner/>
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <GitHubFloatButton />
      <Routes>
        <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/signup" element={<RedirectAuthenticatedUser><SignUpPage /></RedirectAuthenticatedUser>} />
        <Route path="/login" element={<RedirectAuthenticatedUser><LoginPage /></RedirectAuthenticatedUser>} />
        <Route path="/verify-email" element={<EmailVerificationPage />} />
        <Route path="/forgot-password" element={<RedirectAuthenticatedUser><ForgotPasswordPage /></RedirectAuthenticatedUser>} />
        <Route path="/reset-password/:token" element={<RedirectAuthenticatedUser><ResetPasswordPage /></RedirectAuthenticatedUser>} />

      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </motion.div>
  );
}

export default App;
