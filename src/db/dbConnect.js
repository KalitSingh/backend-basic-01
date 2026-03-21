const mongoose = require("mongoose") 
// const dotenv = require("dotenv")
// dotenv.config()

async function dbConnect(){
    try {
        await mongoose.connect("mongodb+srv://ytBackend:X4yFRnGsLziKawnA@yt-complete-backend.flly8lj.mongodb.net/hally")
        console.log("Databse Connected Successfully")
    }
    catch {
        return "Db Connection Error !!"
    }
}

module.exports = dbConnect