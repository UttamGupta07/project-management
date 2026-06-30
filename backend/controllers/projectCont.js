const Project=require("../models/project");

const addProject=async(req,res)=>{
  try{
      const project =await Project.create(req.body);
    res.status(201).json({
        msg:"Project added",
        project
    });
  }
  catch(err){
    res.status(400).json(err)
  }
};
const approve=async (req, res) => {
  const { id } = req.params;

  try {
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        msg: "Project not found",
      });
    }

    project.status = "approved";
    await project.save();

    res.status(200).json({
      msg: "Project approved successfully",
      project,
    });
  } catch (err) {
    res.status(500).json({
      msg: "Internal Server Error",
      error: err.message,
    });
  }
};
const reject=async (req, res) => {
  const { id } = req.params;

  try {
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        msg: "Project not found",
      });
    }

    project.status = "rejected";
    await project.save();

    res.status(200).json({
      msg: "Project rejected successfully",
      project,
    });
  } catch (err) {
    res.status(500).json({
      msg: "Internal Server Error",
      error: err.message,
    });
  }
}

// const teacherProject=async(req,res)=>{
//   const {id}=req.params;
//   try{
//     const projects=await Project.find({teacherId:id});
//     res.json({
//       msg:"data fetched",
//       projects
//     });
//   }catch(err){
//     res.status(400).json(err)
//   }
// }
const stProject=async(req,res)=>{
  const {id}=req.params;
  try{
    const studentProjects=await Project.find({studentId:id});
    res.status(200).json({
      msg:"All projects fetched",
      studentProjects
    });
  }catch(err){
    res.status(400).json(err);
  }
}
const teacherProject=async(req,res)=>{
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
}

module.exports={addProject,reject,approve,stProject,teacherProject}