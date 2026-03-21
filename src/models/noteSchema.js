const mongoose = require("mongoose") 


// note details a note would have = {title, description}
const noteSchema = new mongoose.Schema({
    title: String,
    description: String
})

const noteModel = mongoose.model("note", noteSchema); 

module.exports = noteModel