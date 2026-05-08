const User=require("../model/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");


//sign up
exports.signUp=async(req, res)=>{
    try{
        // data extract 
        const {name, email, password, role}=req.body;

        //  data validation
        if(!name|| !email || !password || !role){
            return res.status(400).json({
                success:false,
                message:"Required field is missing."
            })
        }

        // check the eamil if not found
        const user= await User.findOne({email});
        if(user){
            return res.status(400).json({
                success:false,
                message:"Invalid user"
            })
        }

        //if eamil not matching then hashed password
        let salt=10;
        const hashpassword=await bcrypt.hash(password,salt);

        const newUser=await User.create({
            name,email,password:hashpassword,role
        })
        return res.status(201).json({
            success:true,
            message:"sing up successfully",
            newUser
        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:true,
            message:"something went wrong please try again later."
        })
    }
}

//Sign in 
exports.signIn=async(req,res)=>{
    try{
        //data fetch
        const {email, password}=req.body;

        //validation 
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Email and password must be require"
            })
        }

        //user avalibility check 
        const user=await User.findOne({email});
        if(!user){
            return res.status(401).json({
                success:false,
                message:"invalid details signup first"
            })
        }

        //password compare
        const comparePassword= await bcrypt.compare(password,user.password);

        //token
        const payload={
            id:user._id,
            eamil:user.email,
            role:user.role
        }
        const token= await jwt.sign(payload,process.env.SECRET_KEY,{
            expiresIn:"5min"
        })
        user.password=undefined;
        user.token=token;

        //cookie
        const options={
            httpOnly:true,
            expires:new Date(Date.now()+20*60*60*1000)
        }
        return res.cookie("token",token,options).status(201).json({
            success:true,
            message:"Login successfully",
            token
        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Somthing went wrong please try again later"
        })
    }
}