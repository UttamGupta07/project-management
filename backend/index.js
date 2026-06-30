const express=require("express");
const app=express();
const cors = require("cors");
require("dotenv").config();
const {main}=require("./db/db");
const userRouter=require("./routes/userRoutes");
const projectRouter=require("./routes/projectRoute");

app.use(express.json());
app.use(cors())
// main()
app.listen(process.env.PORT,()=>{
    console.log("Server stared!");
    
});
app.use("/",userRouter);
app.use("/",projectRouter);