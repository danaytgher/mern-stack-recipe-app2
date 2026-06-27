import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export const Register = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const {register} = useContext(AuthContext)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await register(username, email, password)
            navigate('/')
        } catch (error) {
            console.error('Register error', error)
        }
    }

  return (
    <div className='max-w-md mx-auto p-4'>
        <h1 className='text-2xl font-bold mb-4'>Register</h1>
        <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
                <label className='block text-gray-700'>Username</label>
                <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className='w-full p-2 border rounded'
                required
                 />
            </div>
            <div>
                <label className='block text-gray-700'>Email</label>
                <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='w-full p-2 border rounded'
                required
                 />
            </div>
            <div>
                <label className='block text-gray-700'>Password</label>
                <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='w-full p-2 border rounded'
                required
                 />
            </div>
            <button 
            type='submit'
            className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'
            >
                Register
            </button>
        </form>
    </div>
  )
}