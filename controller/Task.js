const Task=require("../model/Task");
const User=require("../model/User");

exports.createTask=async(req, res)=>{
    try{
        //data featch 
        const {title,description}=req.body;
        // validation 
        if(!title || !description){
            return res.status(400).json({
                success:false,
                message:"Require field is missing"
            })
        }

        // fetch user id (set by isAuth middleware)
        if(!req.user?.id){
            return res.status(401).json({
                success:false,
                message:"please login first"
            })
        }
        const userId=req.user.id;

        // featch id from db
        const user=await User.findById(userId);

        //create task 
        const newTask=await Task.create({
            title, description, user})

        //update user record (how many task created)
        const updatedTask=await User.findByIdAndUpdate(userId,
            {$push: {tasks:newTask._id}},
            {new:true}
        ).populate("tasks").exec();

        return res.status(201).json({
            success:true,
            message:"Task created successfully.",
            updatedTask
        })

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Somthing went wrong please try after sometime"
        })
    }
}

//featch all tasks
exports.getAllTask=async(req,res)=>{
    try{
        const allTask= await Task.find();
        return res.status(200).json({
            success:true,
            message:"All Task feached successfully",
            allTask
        })
    }
    
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}


//fatch task by user
exports.getTaskByUser=async(req,res)=>{
    try{
        //store user id 
        const userId= req.user.id;
        //featch user using id 
        const fetchUser=await User.findById(userId);

        if(!fetchUser){
            return res.status(404).json({
                success:false,
                message:"USer not found."
            })
        }
        // task fetch accroding to particular user
        const getTask=await User.findById(userId).populate('tasks').exec();


        return res.status(200).json({
            success:true,
            message:"Task fetched user successfully.",
            getTask
        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}


//update task 
exports.updateTask=async(req,res)=>{
    try{
        const taskId=req.params.taskId;    //req.body.taskId
        const {title,description}=req.body;
        const userId=req.user.id;
        const user=await User.findById(userId);

        const task= await Task.findByIdAndUpdate(taskId,{title,description},{new:true});

        return res.status(200).json({
            success:true,
            message:"task has been updated successsfully.",
            task
        })

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}

exports.deleteTask=async(req,res)=>{
    try{
        const taskId=req.body.taskId;
        const userId=req.user.id;
        const user= await User.findById(userId);

        const deletedTask=await Task.findByIdAndDelete(taskId);
        const updatedUser=await User.findByIdAndUpdate(userId,{
            $pull:{tasks:deletedTask._id}
        },{new:true}).populate("tasks").exec()

        return res.status(200).json({
            success:true,
            message:"Task deleted successfully",
            updatedUser
        })

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}