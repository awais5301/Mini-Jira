import { getcomments, createComment } from "./comment.controller.js";

import authtoken from "../../middleware/auth.middleware.js";
import { Router } from "express";


const router = Router();

router.get('/issues/:id/comments', authtoken , getcomments);
router.post('/issues/:id/comments', authtoken , createComment);

export default router