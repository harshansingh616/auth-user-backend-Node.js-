const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerUser = async(req,res) => {
    try{
        const{name, email,password} = req.body;

        if(!name || !email || !password)
        {
            return res.status(400).json({message:"All fileds required"});
        }

        const userExist = await User.findOne({email});

        if(userExist)
        {
            return res.status(409).json({message:"User Already Exist"});
        }
        
        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
             name,
             email,
            password: hashedPassword
        })
           
        return res.status(200).json({message:`User ${name} with ${email} has been registered`});


    }catch(error)
    {
        return res.status(500).json({message:error.message});
    }
}

exports.login = async (req,res) => {
    try{
        const {name,email,password} = req.body;

        const user = await User.findOne({email}).select("+password");

        if(!user)
        {
            return res.status(403).json({message:"Invalid Email"});
        }
        
        const userMatch = await bcrypt.compare(password, user.password);
        if(!userMatch)
        {
            return res.status(403).json({message:"Invalid Credentials"});
        }

        const token = await jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1h" }
        );

        return res.json({token})

    }catch(error)
    {
        return res.status(500).json({message: error.message});
    }
}