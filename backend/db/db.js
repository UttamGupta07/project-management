const mongoose=require("mongoose");
require("dotenv").config();

const main=async()=>{
    await mongoose.connect(process.env.DB).then(()=>{
        console.log("database connected");
        
    }).catch((err)=>{console.log(err);
    })
    
};
main();
