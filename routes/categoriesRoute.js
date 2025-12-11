import express from "express";
import {addCat, updateCat,displayCat,displayCatById,deleteCat} from "../controller/categoriesController.js";
const router=express.Router();
router.post("/addCat",addCat);
router.put("/updateCat/:id",updateCat);
router.get("/displayCat",displayCat);
router.get("/displayCatById/:id",displayCatById);
router.delete("/deleteCat/:id",deleteCat);
export default router;