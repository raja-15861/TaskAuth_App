const mongoose=require("mongoose");

const db=()=>{
    mongoose.connect(process.env.DB_URL)
    .then(()=>{
        console.log("Server is connected to the databse successfully.");
    })
    .catch((err)=>{
        console.log(err);
        console.log("somthing went wrong while db connected to the server!");
        process.exit(0);
    })
}

module.exports=db;