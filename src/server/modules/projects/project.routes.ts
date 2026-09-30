import admin from '../../middleware/admin.middleware.js'
import authtoken from '../../middleware/auth.middleware.js'
import{create, getProjects} from './project.controller.js'
import { Router } from 'express'

const router = Router()

router.get('/project',authtoken, getProjects);
router.post('/project', authtoken, admin, create);

export default router;