import {db} from "../database/db.js"

export const addPost=(req,res)=>{
    const {category_id,tag_id,author_id,title,slug,status}=req.body;
    db.query("insert into posts(category_id,tag_id,author_id,title,slug,status) values(?,?,?,?,?,?)",
        [category_id,tag_id,author_id,title,slug,status],
        (err)=>{
            if (err) return res.json({message:"post not added"})
                return res.json({message:"post added well!"})
        }
    );
};
export const displayPost=(req,res)=>{
    db.query("select *from posts",(err,result)=>{
        if(err) return res.json({Error:"fail to fetch Posts",err});
        return res.json(result);
    });
}
export const displayPostById=(req,res)=>{
    const{id}=req.params;
    db.query("select *from posts where id=?",
        [id],
        (err,result)=>{
            if(err) return res.json({error:err});
            return res.json(result);
        }
    );
}
export const updatePost=(req,res)=>{
    const {id}=req.params;
    const {category_id,tag_id,author_id,title,slug,status} =req.body;
    db.query("update posts set category_id=?,tag_id=?,author_id=?,title=? , slug=?, status=? where id=?",
        [category_id,tag_id,author_id,title,slug,status,id],
        (err,result)=>{
            if(err) return res.json({message:"Failed to update post!"});
            if(result===0) return res.status(404).json({message:"post not found!"});
return res.json({message:`post updated successful`});
        }
    );
}

export const deletePost=(req,res)=>{
    const {id}=req.params;
    db.query("delete from posts where id=?",
        [id],
        (err)=>{
            if(err) return res.json({error:"failed to delete post",err});
            return res.json({message:"post deleted successful!"});
        }
    );
}
