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
        console.log("noteData Db Creation Error: Note is Not Created in db")
    }

    res.status(200).json({
        message: "Note Created Succesfully !",
        note: noteData
    })
})


// To get note Details from MongoDB
app.get("/notes", async(req, res) => {

    // Extracting data from MongoDb 'note' named Collections
    const noteDetails = await noteModel.find() // this model.find() return an array containing all DB data, us model ka yaha pe noteModel ka
    

    // sending response to frontend 
    res.status(201).json({
        message: "Data Fetched Successfully",
        noteDetails: noteDetails
    })
})

// To fetch single note data form DB collection 
app.get("/singleNote", async(req, res) => {

   const singleNote = await noteModel.findOne({
        title: "1"
    }) // findOne ke ander condition kah rahi hai ki jis note ka title: "100" ho us note ke data ko fetch karo
   

    //  Sending succes data to frontend
    res.status(200).json({
        message: "Data Fetched Succesfully",
        note: singleNote
    })
})

// To delete note from DB 
app.delete("/notes/:id", async(req, res) => {

    // getting id from frontend jiske basis pe DB note delete karna hai 
    const {id} = req.params

    // Now finding and deleting note from DB
    const deleteNote = await noteModel.findOneAndDelete({
        _id: id
    }) 

    // Sending Succes response to the frontend 
    res.status(200).json({
        message: "note deleted succesfully",
        deletedNote: deleteNote
    })
})


// To updata existing note detail in DB
app.patch("/notes/:id", async(req, res) => {
    // Details from frontend side need as condition and update details 
    const {id} = req.params; // needed as condition
    const {description} = req.body; // update details 


    const updatedNoteDetails = await noteModel.findOneAndUpdate(
        {
            _id: id // Condition to find note details in DB model (noteModel)
        }, 
        {
            description: description // details to update in finded note in noteModel
        }
    ) 

    res.status(200).json({
        message: "Details Updated succesfully",
        updatedNote: updatedNoteDetails
    })

})



module.exports = app