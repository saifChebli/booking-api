import express from 'express'
import { login, register } from '../controllers/auth.controller.js'



const router = express.Router()


// POST - REGISTER
router.post('/users' , register )

// POST - LOGIN
router.post('/' , login)




export default router