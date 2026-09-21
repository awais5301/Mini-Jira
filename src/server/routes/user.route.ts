import { Router } from 'express';
import { me, updateUser } from '../controller/user.controller.js';
import authtoken from '../middleware/auth.middleware.js';



const router = Router();

router.get('/me', authtoken , me);
router.put('/me', authtoken , updateUser);

export default router;

