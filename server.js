const express = require("express") 

const app = express() 


// api's 
app.get("/", (req, res) => {
    res.send("Hello World !")
})


app.get("/homePage", (req, res) => {
    res.send("Home Page ..................")
})

app.get("/aboutPage", (req, res) => {
    res.send("It's Me - Kalit Singh, Thankyou for visiting here in my site !!")
}) 


// server is starting 
app.listen(4000, () => {
    console.log("Server is Running at port 4000")
})