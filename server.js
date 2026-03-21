const app = require("./src/index") 
const dbConnect = require("./src/db/dbConnect")


dbConnect()


// server is starting 
app.listen(4000, () => {
    console.log("Server is Running at port 4000")
})