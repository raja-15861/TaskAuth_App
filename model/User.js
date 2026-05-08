//import mongoose
const mongoose=require("mongoose");

//create user schema
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true,
        trim:true
    },
    password:{
        type:String,
        require:true,
        trim:true
    },
    role:{
        type:String,
        enum:["user","admin"],
        require:true
    },
    tasks:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Task"
    }]
})

module.exports=mongoose.model("User",userSchema)

