const mongoose= require("mongoose")
const SavedDateSchema= new mongoose.Schema({

    user:{type:mongoose.Schema.Types.ObjectId, ref:"user", required:true},
  
    date:{type:String, required:true, trim:true},
    note:{type:String, default:"", trim:true},

    weather:{type:Object, default:null},
    location:{type:String, default:"", trim:true}
}, {timestamps:true, strict:"throw"})

SavedDateSchema.index({user:1, date:1}, {unique:true})

const SavedDateModel= mongoose.model("savedDate", SavedDateSchema)

module.exports=SavedDateModel