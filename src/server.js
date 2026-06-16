import express from 'express'
import { connectDB } from './config/db.js'
import cors from 'cors'
import morgan from 'morgan'
import { env } from './config/env.js'
import authRoutes from './routes/auth.route.js'
import userRoutes from './routes/user.route.js'
import roomRoutes from './routes/room.route.js'
import bookingRoutes from './routes/booking.route.js'
import cookieParser from 'cookie-parser' // Read JWT that stored in cookies

const app = express()


// Middlewares
app.use(express.json()) // Built-in middleware
app.use(cors({
    origin : env.CLIENT_URL,
    credentials : true // Ready to use http-only cookies
}))
app.use(morgan('combined'))
app.use(cookieParser())

// Routes
app.use(authRoutes)
app.use(userRoutes)
app.use(roomRoutes)
app.use(bookingRoutes)


// Database Connection
connectDB()



// Health Check
app.get('/api/health' , (req , res) => {
    res.json({ message : 'API IS RUNNING' })
})



app.listen(env.PORT , () => {
    console.log(`Server running on port ${env.PORT}`)
})