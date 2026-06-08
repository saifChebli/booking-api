import express from 'express'
import { connectDB } from './config/db.js'
import cors from 'cors'
import morgan from 'morgan'
import { env } from './config/env.js'
import authRoutes from './routes/auth.route.js'

const app = express()


// Middlewares
app.use(express.json()) // Built-in middleware
app.use(cors())
app.use(morgan('combined'))


// Routes
app.use(authRoutes)




// Database Connection
connectDB()



// Health Check
app.get('/api/health' , (req , res) => {
    res.json({ message : 'API IS RUNNING' })
})



app.listen(env.PORT , () => {
    console.log(`Server running on port ${env.PORT}`)
})