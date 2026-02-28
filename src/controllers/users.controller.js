//const users = require("../data/user");
const User = require("../models/User")
console.log("✅ users.controller.js loaded");
const bcrypt = require("bcryptjs");


exports.createUser= async (req, res) =>{
    console.log("🔥 CREATE USER HIT");
    try{
    const {name,email, password,address,contactNo} = req.body;
    if(!name || !email)
    {
        return res.status(400).json({message: "Name and Email is required"});
    }
    const userExist = await User.findOne({email});

    if(userExist)
    {
        return res.status(409).json({message:"User already Exist"});
    }
    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await User.create({name, email,password : hashedPassword ,address,contactNo})
    return res.status(201).json({newUser});

    }catch(error)
    {
        return res.status(500).json({ message: error.message });
    }
}

exports.getUsers= async (req,res)=>{
    try{
        const users = await User.find();
        return res.json(users);
    }catch(error)
    {
        return res.status(500).json({message: error.message});
    }
}

exports.getUserById = async (req,res)=>{
    try{
        const user = await User.findById(req.params.id);
        if(!user)
        {
            res.status(404).json({message:"user not found"});
        }
        return res.json(user);

    }catch(error)
    {
        return res.status(500).json({message: error.message});
    }
}

exports.updateUser = async (req,res)=>{
    try
    {

    const user = await User.findByIdAndUpdate(req.params.id,req.body, {new:true});
    if (!user)
    {
    return res.status(404).json({ message: "User not found" });
    }
        
    return res.json(user);

    }
    catch(error)
    {
        return res.status(500).json({message: error.message});
    }
    }

exports.deleteUser = async (req,res)=>{
    try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "User deleted" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}