import { create } from "zustand"
import axios from "axios"

const API_URL = `http://localhost:8000/api/auth`
axios.defaults.withCredentials = true
export const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    error: null,
    isLoading: false,
    isCheckingAuth: true,
    isSubmitted: false,
    signup: async (email, name, password) => {
        set({ isLoading: true })
        try {
            console.log(email, password, name)
            const res = await axios.post(`${API_URL}/signup`, {
                email,
                password,
                name,
            }
            )
            console.log(res)
            set({ user: res.data.user, isAuthenticated: true, isLoading: false })
        } catch (error) {
            console.log(error)
            set({ error: error.response?.data?.message || "Error signing up", isLoading: false })
            throw error
        }
    },
    verifyEmail: async (code) => {
        set({ isLoading: true, error: null })
        try {
            const res = await axios.post(`${API_URL}/verify-email`, { code })
            set({ user: res.data.user, isLoading: false, isAuthenticated: true })
            return res.data
        } catch (error) {
            set({ error: error.response?.data?.message || "Error verifying email", isLoading: false })
            throw error
        }
    },
    checkAuth: async () => {
        await new Promise((resolve) => setTimeout(resolve, 2000))
        set({ isCheckingAuth: true, error: null })
        try {
            const res = await axios.get(`${API_URL}/check-auth`)
            set({ user: res.data.user, isAuthenticated: true, isCheckingAuth: false })
        } catch (error) {
            console.log(error)
            set({ error: null, isCheckingAuth: false, isAuthenticated: false })
        }
    },
    login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
            const res = await axios.post(`${API_URL}/login`, {
                email,
                password,
            })
            set({ user: res.data.user, isLoading: false, isAuthenticated: true })
            return res.data
        } catch (error) {
            set({ error: error.response?.data?.message || "Error logging user", isLoading: false })
            throw error
        }
    },
    logout: async () => {
        set({ isLoading: true, error: null })
        try {
            const res = await axios.post(`${API_URL}/logout`)
            set({ user: null, isLoading: false, isAuthenticated: false })
        } catch (error) {
            set({ error: error.response?.data?.message || "Error logging out", isLoading: false })
            throw error
        }
    },
    forgotPassword: async (email) => {
        set({ isLoading: true, error: null })
        try {
            await axios.post(`${API_URL}/forgot-password`, {
                email,
            })
            set({ isLoading: false, error: null, isSubmitted: true })
        } catch (error) {
            set({ error: error.response?.data?.message || "Error forgetting password", isLoading: false })
            throw error
        }
    },
    resetPassword: async (token, password) => {
        set({ isLoading: true, error: null })
        try {
            console.log("token", token)
            const res = await axios.post(`${API_URL}/reset-password/${token}`, {
                password,
            })
            set({ isLoading: false })
        } catch (error) {
            set({ error: error.response?.data?.message || "Error resetting password", isLoading: false })
            throw error
        }
    }

}))

