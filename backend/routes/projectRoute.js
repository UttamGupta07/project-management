const Project=require("../models/project");
const router=require("express").Router();
const verifyUser=require("../middelware/verifyuser")
const{addProject,approve,reject,stProject,teacherProject}=require("../controllers/projectCont")

router.post("/student/addproject",verifyUser,addProject)
 router.post("/teacher/project/:id/approve", verifyUser,approve);
 router.post("/teacher/project/:id/reject", verifyUser,reject );
router.get("/teacher/projects/:id",verifyUser,teacherProject);
router.get("/student/:id/projects",verifyUser,stProject);
module.exports=router;
