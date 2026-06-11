import express from 'express'
import { login, register, verification } from '../controllers/auth.controller.js'



const router = express.Router()


// POST - REGISTER
router.post('/users' , register )

// GET - Verify user
router.get('/users/:verificationToken' , verification)

// POST - LOGIN
router.post('/' , login)




export default router