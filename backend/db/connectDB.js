const mongoose = require("mongoose")

async function connectDB() {
    try {
        console.log(process.env.MONGO_URI)
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`MongoDB Connected: ${conn.connection.host}`)
    } catch (error) {
        console.log("Error connection to MongoDb: ", error.message)
    }
}


module.exports = connectDB