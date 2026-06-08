import User from '../models/User.js'
// import { body } from 'express-validator'
import validator from 'validator'
import bcrypt from 'bcrypt'
import { generateToken } from '../utils/generateToken.js'
// Workflow : Validate --> Check Email --> Hash Password --> Generate Token --> Save User --> Send Email --> Return Response

export const register = async (req , res) => {
    try {

        const { fullName , email , password } = req.body 
        // Validation
        if(!fullName || !email || !password) return res.status(400).json({message : "All fields are required !"})
        
        if (!validator.isEmail(email)) return res.status(400).json({message : "Invalid Email !"})

        if (!validator.isLength(password , { min : 8 })) return res.status(400).json({message : 'Invalid Password !'})

        const existingUser = await User.findOne(email)

        if (existingUser) return res.status(400).json({message : 'Email already exist !'})

        const hashedPassword = await bcrypt.hash(password , 10)

        const token = generateToken({email})

        const user = await User.create({fullName , email , password : hashedPassword , verificationToken : token})

        // Send Verification Email

    } catch (error) {
        res.status(500).json({message : "Internal Server Error"})
    }
}


export const login = async (req , res) => {
    try {
        
    } catch (error) {
        
    }
}