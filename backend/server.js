const express = require("express");
const dotenv = require('dotenv');
const cors = require("cors")
const cookieParser = require("cookie-parser")
dotenv.config({ path: '../.env' });

const connectDB = require("./db/connectDB.js");
const authRoutes = require("./routes/auth.js")
const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }))
app.use(cookieParser())
app.use(express.json())
app.use("/api/auth", authRoutes)

app.listen(8000, async () => {
    await connectDB();
});
