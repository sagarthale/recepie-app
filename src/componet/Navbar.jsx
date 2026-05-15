import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className='bg-green-600 h-20 w-full text-amber-50 flex items-center justify-between px-8 shadow-md'>
      
      
      <h1 className='text-3xl font-bold cursor-pointer'>
        Tasty
      </h1>

      
      <div className='flex gap-8 text-lg font-semibold'>
        <Link to="/" className='hover:text-yellow-300 hover:underline transition duration-300'>
          RecipesList
        </Link>

        <Link to="/Home" className='hover:text-yellow-300 hover:underline transition duration-300'>
          Home
        </Link>

        <Link to="/services" className='hover:text-yellow-300 hover:underline transition duration-300'>
          Services
        </Link>

        <Link to="/blog" className='hover:text-yellow-300 hover:underline transition duration-300'>
          Blog
        </Link>

        <Link to="/contact" className='hover:text-yellow-300 hover:underline transition duration-300'>
          Contact
        </Link>
      </div>

    </div>
  )
}

export default Navbar;