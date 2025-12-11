import {db} from "../database/db.js"

export const addCat=(req,res)=>{
    const {name}=req.body;
    db.query("insert into categories(name) values(?)",
        [name],
        (err)=>{
            if (err) return res.json({message:"category not added"})
                return res.json({message:"Category added well!"})
        }
    );
};
export const displayCat=(req,res)=>{
    db.query("select *from categories",(err,result)=>{
        if(err) return res.json({Error:"fail to fetch categories",err});
        return res.json(result);
    });
}
export const displayCatById=(req,res)=>{
    const{id}=req.params;
    db.query("select *from categories where category_id=?",
        [id],
        (err,result)=>{
            if(err) return res.json({error:err});
            return res.json(result);
        }
    );
}
export const updateCat=(req,res)=>{
    const {id}=req.params;
    const {name} =req.body;
    db.query("update categories set name=? where category_id=?",
        [name,id],
        (err,result)=>{
            if(err) return res.json({message:"Failed to update category!"});
return res.json({message:`category updated successful`});
        }
    );
}

export const deleteCat=(req,res)=>{
    const {id}=req.params;
    db.query("delete from categories where category_id=?",
        [id],
        (err)=>{
            if(err) return res.json({error:"failed to delete category",err});
            return res.json({message:"Category deleted successful!"});
        }
    );
}
