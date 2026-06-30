
const bcrypt=require("bcrypt");
const User=require("../models/user")
const jwt=require("jsonwebtoken");
const verifyUser = require("../middelware/verifyuser");

const signup= async (req, res) => {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role) {
        return res.status(400).json({
            msg: "Some input fields are missing!"
        });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.status(409).json({
            msg: "User already exists."
        });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        email,
        password: hashPassword,
        role
    });

    res.status(201).json({
        msg: "User registered successfully",
        user
    });
};

const login=async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            msg: "Both email and password are required"
        });
    }

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(404).json({
            msg: "User not registered. Please register first."
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({
            msg: "Incorrect password!"
        });
    }

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    res.status(200).json({
        msg: "Login successful",
        data: {
            id: user._id,
            token,
            role: user.role,
            name:user.username
        }
    });
}

const allteacher=async(req,res)=>{
    try{
        const teachers=await User.find({role:"Teacher"});
        res.status(200).json({
            msg:"all teachres found",
            teachers
        })
    }catch(err){
    res.status(400).json("Some error occurd");


    }
}
module.exports={login,signup,allteacher}