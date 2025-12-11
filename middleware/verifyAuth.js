import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export const authCheck=(req,res,next)=>{
    const authHead=req.header['authorization'];
    const mytoken=authHead && authHead.split(' ')[1];
    if(!mytoken) return res.json({message:"Token required!"});
    jwt.verify(mytoken,process.env.SECRET_KEY,(err,user)=>{
        if (err) return res.json({message:"invalid token",err});
        req.user=user;
        next();
    })
}
