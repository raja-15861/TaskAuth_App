// import express
const express=require('express');
//express init
const app=express();

//dotenv config
const dotenv=require('dotenv')
dotenv.config();



// middleware
app.use(express.json());
const cookieParser=require("cookie-parser");
app.use(cookieParser())

const userRoute=require("./routes/index");
app.use('/api',userRoute);

const db=require("./config/db");
db();

//databse listen 
const PORT=process.env.PORT;
app.listen(PORT,()=>{
    console.log("server is listen to Port ",PORT)
})


