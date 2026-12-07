const jwt=require("jsonwebtoken");
const User = require("../models/userModel");


const authMiddleware=async(req,res,next)=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(403).json({
                success:false,
                msg:"Access denied, No token provided"
            })
        }
        const token=authHeader.split(" ")[1]
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        const user=await User.findById(decoded.id)
        if(!user){
            return res.status(401).json({
                success:false,
                msg:"Invalid token"
            })
        }
        req.user=user
        next()

    }catch(error){
        return res.status(401).json({
            success:false,
            msg:"No token provided or invalid token"
        })
    }
}
module.exports=authMiddleware