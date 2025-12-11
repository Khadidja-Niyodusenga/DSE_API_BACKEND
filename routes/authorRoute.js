import express from "express";
import {authCheck} from "../middleware/verifyAuth.js"
import { createAccount,login,displayAuthor }  from "../controller/authorController.js";
const router=express.Router();
router.post("/createAccount",createAccount);
router.post("/login",login);
router.get("/displayAuthor",displayAuthor);
export default router;