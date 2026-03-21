const express = require("express") 
const noteModel = require("./models/noteSchema")

// server initialization
const app = express() 

// midle-ware function to read json data comming from user side 
app.use(express.json())


// Api's need to create in this backend
/*

POST /notes => Create a note inside *note* collection in DB
GET /notes => Get all notes store in ... DB
DELETE /notes/:id => Delete a note in ...
PATCH /notes/:notes => Updata a existing note in DB

*/

// To Store Note Details inside MongoDB
app.post("/notes", async (req, res) => {
    const noteData = req.body  /* {title, description} */

    // Now storing it inside DB Collection using Schema/noteModel 
    // noteModel.create({}) method used to store data inside mongoDB collection

    try
    { await noteModel.create({
        title: noteData.title, 
        description: noteData.description
    }) 
    }
    catch {
        return "noteData Db Creation Error: Note is Not Created in db"
    }

    res.status(200).json({
        message: "Note Created Succesfully !",
        note: noteData
    })
})


// To get note Details from MongoDB
app.get("/notes", (req, res) => {

    // Extracting data from MongoDb 'note' named Collections
    try {
    const noteDetails = noteModel.find() // this model.find() return an array containing all DB data, us model ka yaha pe noteModel ka
    }
    catch{
        res.status(404).json({
            message: "Not Fetched Data From Database"
        })
    }

    // sending response to frontend 
    res.status(201).json({
        message: "Data Fetched Successfully",
        noteDetails: noteDetails
    })
})






module.exports = app