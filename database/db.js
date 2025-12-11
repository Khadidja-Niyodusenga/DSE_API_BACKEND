import mysql from "mysql2";

export const db=mysql.createPool({
    host:"127.0.0.1",
    user:"root",
    password:"",
    database:"dse_blog_api",
    port:3306

});

db.getConnection((err,connect)=>{
    if(err){ console.log("connection fail!",err);}
    else{
        console.log("Database connected successful!");
    }
return connect.release();
});