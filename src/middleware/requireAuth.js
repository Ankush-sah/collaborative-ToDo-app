const jwt=require("jsonwebtoken");
const User=require("../models/User");
module.exports=async function requireAuth(req,res,next){
 const header=req.headers.authorization||"";const [scheme,token]=header.split(" ");
 if(scheme!=="Bearer"||!token)return res.status(401).json({success:false,message:"Authentication required."});
 try{const payload=jwt.verify(token,process.env.JWT_SECRET);const user=await User.findById(payload.sub).select("_id name email");if(!user)return res.status(401).json({success:false,message:"Account no longer exists."});req.user=user;next();}
 catch(error){return res.status(401).json({success:false,message:"Your session is invalid or has expired. Please sign in again."});}
};
