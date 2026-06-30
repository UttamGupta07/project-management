const mongoose=require("mongoose");
require("dotenv").config();

const main=async()=>{
    await mongoose.connect("mongodb://uttam:uttam1234@ac-9iynef6-shard-00-00.n0ufwsq.mongodb.net:27017,ac-9iynef6-shard-00-01.n0ufwsq.mongodb.net:27017,ac-9iynef6-shard-00-02.n0ufwsq.mongodb.net:27017/lms?ssl=true&replicaSet=atlas-eouent-shard-0&authSource=admin&appName=project").then(()=>{
        console.log("database connected");
        
    }).catch((err)=>{console.log(err);
    })
    
};
main();
