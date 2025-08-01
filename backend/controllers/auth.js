const userModel = require("../models/User.js")
const bcryptjs = require("bcryptjs")
const generateTokenAndSetCookie = require("../utils/generateTokenAndSetCookie.js")
const { sendVerificationMail, sendWelcomeEmail, sendResetPasswordMail, sendResetSuccessMail } = require("../mailtrap/email.js")
const crypto = require("crypto")

const signUp = async (req, res) => {
    const { email, password, name } = req.body
    try {
        if (!email || !password || !name) {
            throw new Error("All fields are required")
        }
        const userAlreadyExists = await userModel.findOne({ email: email })
        if (userAlreadyExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            })
        }
        const hashedPassword = await bcryptjs.hash(password, 10)
        const verificationToken = Math.floor(100000 + Math.random() * 900000).toString()
        const user = new userModel({
            email,
            password: hashedPassword,
            name,
            verificationToken,
            verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000
        })

        await user.save()

        generateTokenAndSetCookie(res, user._id)
        await sendVerificationMail(email, verificationToken)

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user: {
                ...user._doc,
                password: undefined
            }
        })
    } catch (err) {

    }
}

const verifyEmail = async (req, res) => {
    const { code } = req.body
    try {
        const user = await userModel.findOne({ verificationToken: code, verificationTokenExpiresAt: { $gt: Date.now() } })
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid or expired verification code" })
        }

        user.isVerified = true
        user.verificationToken = undefined
        user.verificationTokenExpiresAt = undefined
        await user.save()
        await sendWelcomeEmail(user.email, user.name)
        res.status(200).json({
            success: true,
            message: "Email verified successfully",
            user: {
                ...user._doc,
                password: undefined,
            }
        })
    } catch (error) {
        console.log("error in verifyEmail", error)
        res.status(500).json({ success: false, message: "Server error" })
    }
}
const login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }
        const isPasswordValid = await bcryptjs.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Invalid credentials" })
        }

        generateTokenAndSetCookie(res, user._id)

        user.lastLogin = new Date()
        await user.save()

        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            user: {
                ...user._doc,
                password: undefined
            }
        })
    } catch (error) {
        console.log("Error in login", error)
        res.status(400).json({
            success: false,
            message: error.message
        })
    }

}
const logout = async (req, res) => {
    res.clearCookie("token")
    res.status(200).json({ success: true, message: "Logged out successfully" })
}

const forgotPassword = async (req, res) => {
    const { email } = req.body
    try {
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(400).json({
                status: false,
                message: "User not found"
            })
        }
        console.log(user)
        console.log(crypto.randomBytes(20).toString("hex"))
        const resetToken = crypto.randomBytes(20).toString("hex")
        console.log(resetToken)
        const resetTokenExpiresAt = Date.now() + 1 * 60 * 60 * 1000
        user.resetPasswordToken = resetToken
        user.resetPasswordExpiresAt = resetTokenExpiresAt
        user.save()
        await sendResetPasswordMail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetToken}`)
        res.status(200).json({
            success: true,
            message: "Password reset link sent to your email"
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }

}

const resetPassword = async (req, res) => {
    try {
        const { token } = req.params
        const { password } = req.body
        console.log(token, password)
        const user = await userModel.findOne({ resetPasswordToken: token, resetPasswordExpiresAt: { $gt: Date.now() } })

        if (!user) {
            return res.status(400).json({
                status: false,
                message: "Invalid or expired reset token"
            })
        }

        const hashedPassword = await bcryptjs.hash(password, 10)
        user.password = hashedPassword
        user.resetPasswordToken = undefined
        user.resetPasswordExpiresAt = undefined
        await user.save()
        await sendResetSuccessMail(user.email)
        res.status(200).json({
            success: true,
            message: "Password reset successfully"
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

const checkAuth = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId)
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            user: {
                ...user._doc,
                password: undefined
            }
        })
    } catch (error) {
        console.log("Error in checkAuth", error)
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}
module.exports = { signUp, login, logout, verifyEmail, forgotPassword, resetPassword, checkAuth }