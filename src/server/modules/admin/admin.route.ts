import { Router } from 'express'
import authtoken from '../../middleware/auth.middleware.js'
import admin from '../../middleware/admin.middleware.js'
import {
  deleteuser,
  users,
  updateuserRole,
  createUser,
} from '../admin/admin.controller.js'

const router = Router()

router.get('/users', authtoken, admin, users)

router.put('/users/:id', authtoken, admin, updateuserRole)

router.post('/users' ,authtoken, admin , createUser)

router.delete('/users/:id', authtoken, admin, deleteuser)

export default router