import { Router } from 'express'
import authtoken from '../middleware/auth.middleware.js'
import admin from '../middleware/admin.middleware.js'

import {
  getSprints,
  getSprintById,
  createSprint,
  getSprintIssues,
  deleteSprint
} from '../controller/sprint.controller.js'

const router = Router()

router.get('/', authtoken, getSprints)
router.get('/:id/issues', authtoken, admin, getSprintIssues)
router.get('/:id', authtoken, admin, getSprintById)
router.post('/', authtoken, admin, createSprint)
router.delete('/:id', authtoken, admin, deleteSprint)

export default router