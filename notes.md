# Learnings Notes in Whatsapp Hindi Language


## About MongoDB Atlas (Where we create Clustor) 
- Fact: We Connect express server to the Clustor + Database User + Database (all the 3 things ham ek URL me add karte hai that is called MONGO_URI).
- <b>MONGO_URI: Ye ek connection string hoti hai that can be found via clustor by following below steps 
    1. visit Your Clustor inside mongoDB Atlas site.

    2. Click *Connect* button of the selected clustor (jise express se join karana hai us clustor pe jao or connect buton click karo)

    3. It will open a window, there you have to select MongoDB Compas then Click *I have Installed MongoDB compass* , Ab tumhe same window me ek connection string copy karne ka option milega, copy it. **Note** Ye string sirf *Clustor* + *Database User (only Database user name hoga inska **password** is url me dena padega alag se Aur ek **Database name** alag se dena padega*).

    4. Database name ke liye sirf database name url ke last me dedena jab ise mongoose.connect("") ke ander dena.

    ### Flow of Internal Things of MongoBD 
        1. *MongoDB Server* (like Mumbai, etc clustor banate waqt select karte hai wo)

        2. Clustor
        3. Database User 
        4. Database (DB Name) 
        5. Collection (like "note" inside mongoose.model() in our noteSchema.js file) 

        6. data in the form of object key value pair {} 

        *ye chize point 1. to 6. tak sequentially hote hai ek ke ander dusre*



## MongoDb Methods 
1. **noteModel.create({})** - this is used to store data inside noteModel/note named collection in the MongoDB Database 

2. **noteModel.find()**- this method do not take any arguments, but returns all data inside noteModel or (can say note collection that are present in any Database inside clustor of mongoBD). It *returns data in the format of array of object* if no data present in DB the *return empty array*

3. **noteModel.findOne({})** - ye method {} object form me condition leti hai data fetch karne ke liye MongoDb ke ander given noteModel/collection se . *For example*: check *singleNote api* inside *./src/index.js.
It *returns data in the Format of object*. if *no data matched* with given condition then will *return null*.

4. **noteModel.findOneAndDelete({})** - ye method db model se data find karta hai {object from argument} condition ke basis or use delete kar deta hai database collection/model se.
- Ye *ek argument leta hai object form me. as condition*
- ye *return kar deta hai deleted note ko object format me*

5. **model.findOneAndUpdate({}, {})** 
- ye *2 argument leta hai object format me mean {}, {} 2 object comma separated. {first} one ke ander condition(jiske basis pe delete hone wala data DB model/collection me search karta hai) hoti hai {second} ke ander details to updata hoti hai*.
- It *do not return Updated Details* but *existing details that need to be updated, even after updation done*



# Error Handling (global package installation vs local package installation) 

- Jab locally package like *nodemon* install ho jata hai then, terminal ise run karne pe *command not found error* deta hai. So *3 way to fix it below*

    1. Way (Quick fix) - Run nodemon with *npx instead of npm* in terminal like npx nodemon server.js. (*Note about npx*: npx locally installed packages ko bhi run kar deta hai.)

    2. Way - Again install nodemon *globally* like *npm install -g nodemon*. Now can run *nodemon fileName.ext* in terminal, no need npx

    3. Way (Best Practice) - ya phir *Write Scripts in package.json file* like below 
    ```
    "scripts": {
        dev: "nodemon fileName.ext(like server.js)
    }
    ``` 
    Ab can run in terminal - *npm run dev* to run/start file or server