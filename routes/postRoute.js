import express from "express";
import {addPost, updatePost,displayPost,displayPostById,deletePost} from "../controller/postController.js";
const router=express.Router();
router.post("/addPost",addPost);
router.put("/updatePost/:id", updatePost);
router.get("/displayPost",displayPost);
router.get("/displayPostById/:id",displayPostById);
router.delete("/deletePost/:id",deletePost);
export default router;