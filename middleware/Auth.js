const jwt=require("jsonwebtoken");

const { Admin } = require("mongodb");
const User = require("../model/User");

exports.isAuth=async(req,res,next)=>{
    try{
        // featch token from body or cookies
        const token=req.body.token || req.cookies.token || req.header("Authorization").replace("Bearer ",'')

        // if token is not available 
        if(!token || token===undefined){
            return res.status(400).json({
                success:false,
                message:"please login first"
            })
        }

        // if token feached from body or cookie then veriyfing
        const decode= await jwt.verify(token,process.env.SECRET_KEY);

        if(!decode){
            return res.status(400).json({
                success:false,
                message:"Invalid token"
            })
        }
        req.user=decode;
        next();

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Somthing went wrong please try again later"
        })
    }
}

    

// user check 
exports.isUser=async(req,res,next)=>{
    try{
        // extract user type (role)
        const user=req.user.role;
        if(user!=="user"){
            return res.status(403).json({
                success:false,
                messsage:"This is protected for user only."
            })
        }
        next();

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"somthing went wrong plese try again later"
        })
    }
}

//check admin
exports.isAdmin=(req,res,next)=>{
    try{
        //extract user type(role)
        const user=req.user.role;

        // check user permissions
        if(user!=="admin"){
            return res.status(403).json({
                success:false,
                success:"This is protected for Admin only."
            })
        }
        next();

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"somthing went wrong plese try again later"
        })
    }
}





