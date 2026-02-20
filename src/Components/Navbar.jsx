import React from 'react'
import { Coffee } from 'lucide-react'
const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-8 py-4'>

        <div className='flex items-center gap-2'>
        <div><Coffee size={38}/></div>
        <h1 className='text-xl font-semibold'>BRUSSELS BREWERY</h1>
        </div>

        <div className='flex items-center gap-8 '>
            <div className='flex gap-6 '>
            <a href="#shop" className='hover:text-orange-700'>Shop</a>
            <a href="#about" className='hover:text-orange-700'>About</a>
            <a href="#blog" className='hover:text-orange-700'>Blog</a>
            <a href="#locations" className='hover:text-orange-700'>Locations</a>
            <a href="#contact" className='hover:text-orange-700'>Contact</a>
            </div>
            <div>
                <button className='bg-orange-950 text-white py-2 px-4  rounded hover:bg-orange-800 transition'>Order Online</button>
            </div>
            
        </div>

    </div>
  )
}

export default Navbar