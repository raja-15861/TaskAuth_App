const express=require("express");
const router=express.Router();


const {signUp,signIn}=require("../controller/User");
const { isAuth, isUser, isAdmin} = require("../middleware/Auth");
const {createTask,getAllTask,getTaskByUser,updateTask,deleteTask}=require("../controller/Task");


router.post("/signUp",signUp);
router.post("/login",signIn);

//
router.post("/create-task",isAuth,createTask);
router.get("/get-all-task",isAuth,getAllTask);
router.get("/get-task-by-user",isAuth,getTaskByUser);
router.put("/update-task/:taskId",isAuth,isUser,updateTask);
router.delete("/delete-task",isAuth,isUser,deleteTask);



//export router
module.exports=router;