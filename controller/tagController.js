import {db} from "../database/db.js"

export const addTag=(req,res)=>{
    const {name}=req.body;
    db.query("insert into tags(name) values(?)",
        [name],
        (err)=>{
            if (err) return res.json({message:"Tag not added"})
                return res.json({message:"Tag added well!"})
        }
    );
};
export const displayTag=(req,res)=>{
    db.query("select *from tags",(err,result)=>{
        if(err) return res.json({Error:"fail to fetch Tag",err});
        return res.json(result);
    });
}
export const displayTagById=(req,res)=>{
    const{id}=req.params;
    db.query("select *from tags where tag_id=?",
        [id],
        (err,result)=>{
            if(err) return res.json({error:err});
            return res.json(result);
        }
    );
}
export const updateTag=(req,res)=>{
    const {id}=req.params;
    const {name} =req.body;
    db.query("update tags set name=? where tag_id=?",
        [name,id],
        (err,result)=>{
            if(err) return res.json({message:"Failed to update Tag!"});
return res.json({message:`Tag updated successful`});
        }
    );
}

export const deleteTag=(req,res)=>{
    const {id}=req.params;
    db.query("delete from tags where tag_id=?",
        [id],
        (err)=>{
            if(err) return res.json({error:"failed to delete tag",err});
            return res.json({message:"tag deleted successful!"});
        }
    );
}
