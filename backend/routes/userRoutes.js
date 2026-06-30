const router= require("express").Router()
const bcrypt=require("bcrypt");
const User=require("../models/user")
const jwt=require("jsonwebtoken");
const verifyUser = require("../middelware/verifyuser");
const {login,signup,allteacher}=require("../controllers/userCont")

 router.post("/user/signup",signup);
 
router.post("/user/login",login);
router.get("/user/allteachers", verifyUser,allteacher);
module.exports=router;