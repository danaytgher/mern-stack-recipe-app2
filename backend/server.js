import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import recipeRoutes from './routes/Recipes.js'
import { connectDB } from './config/db.js'


dotenv.config()
const PORT =process.env.PORT || 5000

const app = express()
app.use(express.json())
app.use(cors())

app.use('/api/auth', authRoutes)
app.use('/api/recipes', recipeRoutes)





app.listen(PORT, () => {
    connectDB()
    console.log(`server is running on port ${PORT}`)
})
