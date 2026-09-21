import { Router } from "express";
import authtoken from "../middleware/auth.middleware.js";
import admin from "../middleware/admin.middleware.js";
import { deleteuser, users } from "../controller/admin.controller.js";


const router = Router()

router.get('/users' , authtoken , admin , users)
router.delete('/users/:id', authtoken , admin , deleteuser)

export default router