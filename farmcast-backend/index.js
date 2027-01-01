const express = require("express")
const app = express()
const cors= require("cors")
const dotenv= require("dotenv")
const mongoose=require("mongoose")
const path = require("path")
dotenv.config()
app.use(cors())


app.use("/assets", express.static(path.join(__dirname, "assets")))

app.use(express.urlencoded({extended:true}))
app.use(express.json())



const URI=process.env.MONGODB_URI
mongoose.connect(URI)
.then(()=>{
    console.log("database connected successfully");

})
.catch((err)=>{
    console.log("cannot connect to database", err);

})
const UserRouter = require("./routes/user.routes.js")
const DateRouter = require("./routes/date.routes.js")
 app.use("/api/v1", UserRouter)
 app.use("/api/v1", DateRouter)

app.get("/", (request, response)=>{
    response.send("FarmCast application working perfectly and fine")
})

let PORT = process.env.PORT || 5001
app.listen(PORT, (err)=>{
    if(err){
        console.log("Cannot start server at this time", err);

    }else{
        console.log(`Server started on port ${PORT} `);

    }
})
