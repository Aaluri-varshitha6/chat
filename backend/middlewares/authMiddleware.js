
//middleware to protect routes

import User from "../models/User.js";
import jwt from 'jsonwebtoken';

export const protectRoute = async(req,res,next) =>{
    try {
        const token = req.headers.token;
        if(!token){
            return res.status(401).json({success:false,message:"Not authorized, token missing"});
        }
          // Verify token
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
          
           // Get user without password
        const user = await User.findById(decoded.userId).select("-password");

        if(!user){
            return res.status(404).json({ success: false, message: "User not found"});
        }
         // Attach user to request
           req.user= user;
            next();

        
    } catch (error) {
        console.log(error);
        res.status(401).json({
            success:false,
            message:"Invalid or expired toekn"
        });
        
    }
}