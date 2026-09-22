import { Router } from "express";
import  {createIssue, getIssue, updateIssue, deleteissue, getIssueById, searchIssue}  from "../controller/issue.controller.js"
import authtoken from "../middleware/auth.middleware.js";
import admin from "../middleware/admin.middleware.js";

const router = Router();

router.get('/search' , searchIssue)
router.post('/',authtoken, createIssue)
router.get('/',authtoken, getIssue)
router.get('/:id' , getIssueById)
router.use(authtoken)
router.put('/:id',authtoken,  updateIssue)
router.delete('/:id',authtoken,admin, deleteissue)


export default router