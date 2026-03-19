const express = require("express") 

const app = express() 
// using midle-ware function to read json data comming from user side 
app.use(json.express()) 

module.exports = app