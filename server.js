const express = require("express") 
const dbConnect = require("./src/db/dbConnect")


const app = express() 
dbConnect()


// server is starting 
app.listen(4000, () => {
    console.log("Server is Running at port 4000")
})