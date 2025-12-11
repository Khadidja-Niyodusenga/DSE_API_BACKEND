import express from "express";
import {addTag, updateTag,displayTag,displayTagById,deleteTag} from "../controller/tagController.js";
const router=express.Router();
router.post("/addTag",addTag);
router.put("/updateTag/:id",updateTag);
router.get("/displayTag",displayTag);
router.get("/displayTagById/:id",displayTagById);
router.delete("/deleteTag/:id",deleteTag);
export default router;