const Project=require("../models/project");
const router=require("express").Router();
const verifyUser=require("../middelware/verifyuser")
const{addProject,approve,reject,stProject}=require("../controllers/projectCont")

router.post("/student/addproject",verifyUser,addProject)
 router.post("/teacher/project/:id/approve", verifyUser,approve);
 router.post("/teacher/project/:id/reject", verifyUser,reject );
router.get("/teacher/projects/:id",verifyUser,async(req,res)=>{
  const {id}=req.params;
  try{
    const projects=await Project.find({teacherId:id});
    res.json({
      msg:"data fetched",
      projects
    });
  }catch(err){
    res.status(400).json(err)
  }
})



router.get("/student/:id/projects",verifyUser,stProject)

// router.get("/teacher/:id/projects",verifyUser,async(req,res)=>{
//   const {id}=req.params;
//   try{
//     const teacherProjects=await Project.find({teacherId:id});
//     res.status(200).json({
//       msg:"All projects fetched",
//       teacherProjects
//     });
//   }catch(err){
//     res.status(400).json(err);
//   }

// });
module.exports=router
