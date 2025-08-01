const express = require("express")
const { signUp, login, logout, verifyEmail, forgotPassword, resetPassword, checkAuth } = require("../controllers/auth.js")
const verifyToken = require("../middleware/verifyToken.js")

const router = express.Router()

router.get("/check-auth", verifyToken, checkAuth)
router.post("/signup", signUp)
router.post("/login", login)
router.post("/logout", logout)
router.post("/verify-email", verifyEmail)
router.post("/forgot-password", forgotPassword)
router.post("/reset-password/:token", resetPassword)
module.exports = router