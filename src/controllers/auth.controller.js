import User from '../models/User.js'
// import { body } from 'express-validator'
import validator from 'validator'
import bcrypt from 'bcrypt'
import { generateToken } from '../utils/generateToken.js'
// Workflow : Validate --> Check Email --> Hash Password --> Generate Token --> Save User --> Send Email --> Return Response
import { sendVerificationEmail } from '../services/email.service.js'
import { env } from '../config/env.js'

// Register
export const register = async (req , res) => {
    try {

        const { fullName , email , password } = req.body 
        // Validation
        if(!fullName || !email || !password) return res.status(400).json({message : "All fields are required !"})
        
        if (!validator.isEmail(email)) return res.status(400).json({message : "Invalid Email !"})

        if (!validator.isLength(password , { min : 8 })) return res.status(400).json({message : 'Invalid Password !'})

        const existingUser = await User.findOne({email})

        if (existingUser) return res.status(400).json({message : 'Email already exist !'})

        const hashedPassword = await bcrypt.hash(password , 10)

        const token = generateToken({email})

        const user = await User.create({fullName , email , password : hashedPassword , verificationToken : token})

        // Send Verification Email
        await sendVerificationEmail(email , token)

        res.status(201).json({message : "Account created , please check your email !"})

    } catch (error) {
        console.log(error)
        res.status(500).json({message : "Internal Server Error"})
    }
}

// Account Verification

export const verification = async (req , res) => {
    try {
        const { verificationToken } = req.params

        const user = await User.findOne({verificationToken})

        if(!user) return res.status(400).json({message : 'Invalid verification token'})

        user.isVerified = true
        user.verificationToken = null

        await user.save()

        res.status(200).json({message : 'Account verified successfully'})
    } catch (error) {
        console.log(error)
         res.status(500).json({message : 'Internal server error'})
    }
}

// Login
export const login = async (req , res) => {
    try {
        const { email , password } = req.body

        if(!email || !password) return res.status(400).json({message : "All fields are required !"})
        
        if (!validator.isEmail(email)) return res.status(400).json({message : "Invalid Email !"})

        if (!validator.isLength(password , { min : 8 })) return res.status(400).json({message : 'Invalid Password !'})

        const user = await User.findOne({email})

        if (!user) return res.status(400).json({message : 'Invalid credentials !'})

        const passwordMatch = await bcrypt.compare(password , user.password)

        if (!passwordMatch) return res.status(400).json({message : 'Invalid credentials !'})

        if (!user.isVerified) return res.status(400).json({message : 'Please verify your account first'})

        const token = generateToken({id : user._id , email : user.email , role : user.role})


        // HttpOnly Cookie

        res.cookie("accessToken" , token , {
            httpOnly : true, // prevents Javascript from accessing the cookie
            secure : env.NODE_ENV === "production", // Development : localhost uses HTTP / Production : website should use HTTPS
            sameSite : "strict", // Cookie is sent only when the request comes from the same site
            maxAge : 3600000 // 1 hour
        })


        res.status(200).json({
            success : true,
            message : 'Login successful',
            // token , // We don't need to send JWT in response body if we use cookies
            user : {
                id : user._id,
                fullName : user.fullName,
                email : user.email,
                role : user.role
            }
        })

    } catch (error) {
        res.status(500).json({message : 'Internal server error'})
    }
}

// Logout
export const logout = async (req , res) => {
    try {
        res.clearCookie("accessToken")
        return res.status(200).json({
            success : true,
            message : "Logged out successfully"
        })
    } catch (error) {
        res.status(500).json({message : 'Internal server error'})
    }
}