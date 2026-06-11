import express from 'express'
import { me } from '../controllers/user.controller.js'
import { authenticate } from '../middlewares/auth.middleware.js'


const router = express.Router()



// GET - Profile : Authenticated User
router.get('/me' , authenticate , me) // Private Route that need token






export default router