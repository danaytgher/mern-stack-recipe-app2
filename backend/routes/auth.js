import express from 'express'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'
import jwt from 'jsonwebtoken'

const router = express.Router()
const generateToken = (id) => {
     return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '30d'})
}

router.post('/register', async(req, res) => {
    const {username, email, password} = req.body
    

    try {
      if(!username || !email || !password) {
        return res.status(400).json({message: "please fill all fields"})
      }

      const userExists = await User.findOne({email})
      if(userExists) {
         return res.status(400).json({message: "user already exists"})
      }

      const user = await User.create({username, email, password})
      const token = generateToken(user._id)
      res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        token,
      })
    }catch(error) {
        console.log(error)
      res.status(500).json({message: "server error"})
    }
})
router.post('/login', async(req, res) => {
    const {email, password} = req.body

    try {
     const user = await User.findOne({email})
     if(!user || !(await user.matchPassword(password))) {
        return res.status(401).json({message: "invalid credentials"})
     }
     const token = generateToken(user._id)
     res.json({
         _id: user._id,
        username: user.username,
        email: user.email,
        token,
     })
    }catch(error) {
        console.log("🔥 FULL ERROR:", error)
      res.status(500).json({message: "server error"})
    }
})
router.get('/me', protect, async (req, res) => {
     res.status(200).json(req.user)
})


export default router