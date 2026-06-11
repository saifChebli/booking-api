import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'



export const authenticate = (req , res , next) => {
    try {
        // Instead of : Authorization: Bearer token
        const token = req.cookies.accessToken

        if(!token){
            return res.status(401).json({success : false , message : 'Unauthorized'})
        }

        const decoded = jwt.verify(token , env.JWT_SECRET)
        // decoded = {id : '12838238283923' , email : 'alice@gmail.com' , role : 'user'}
        // Attach user to the request
        req.user = decoded // {id : '12838238283923' , email : 'alice@gmail.com' , role : 'user'}

        next()
    } catch (error) {
        return res.status(401).json({success : false , message : 'Invalid token'})
    }
}