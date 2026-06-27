import React from 'react'
import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export const Navbar = () => {
  const { user, logout} = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }



    return (
        <nav className='bg-white shadow-md p-4'>
            <div className='max-w-7xl mx-auto flex justify-between items-center'>
                <Link to='/'>
                    <h1>Recipe</h1>
                </Link>
                 <div className="flex gap-x-4">

                    {user ? (
                      <div className="flex gap-x-4">
                        <Link to='/add-recipe'>
                          <button>Add recipe</button>
                        </Link>
                        <button className='text-gray-600 hover:text-gray-800' onClick={handleLogout}>Logout</button>
                      </div>
                    ): (
                      <>
                       <div className='flex gap-x-4'>
                    <Link to='/login'>
                        <button>Login</button>
                    </Link>
                    <Link to='/register'>
                        <button>Register</button>
                    </Link>
                </div>
                      </>
                    )}

                 </div>

               
            </div>
        </nav>
    )
}