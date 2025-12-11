import {db} from "../database/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

 export const createAccount=(req,res)=>{
    const {name,email,password,role}=req.body;

    bcrypt.hash(password,10,(err,hash)=>{

        if(err) {return res.json({message:"Error is in hashing password!"})}
    db.query(
        "insert into users(name,email,password,role) values(?,?,?,?)",
        [name,email,hash,role],
        (err)=>{
if(err) return res.json({message:"author not created!"});
        return res.json({message:"Author created successful"});
     }
    );
});           
 };

 export const login=(req,res)=>{
    const {email,password}=req.body;

    db.query("select *from users where email=?",
        [email],
        (err,result)=>{
if(err) return res.json({Error:err});
if(result===0) return res.json({message:"User not found"});
bcrypt.compare(password,result[0].password,(err,match)=>{
    if(!match) return res.json({message:"incorrect password"});

    const token =jwt.sign(
        {id:result[0].id},
        process.env.SECRET_KEY,
        {expiresIn:"1d"}
    );
    return res.json({message:"You're successful logged in!",token});
});
    });
 };

 export const displayAuthor=(req,res)=>{
    db.query("select *from users",
        (error,result)=>{
        if(error) return res.json({error:err});
            return res.json(result)
        }
    )
 }