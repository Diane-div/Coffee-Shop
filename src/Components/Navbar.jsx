import React, { useState } from 'react'
import { Coffee, Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='px-6 py-4 md:px-8'>
      
      {/* Main Nav Row */}
      <div className='flex justify-between items-center'>

        {/* Logo */}
        <div className='flex items-center gap-2'>
          <Coffee size={32} />
          <h1 className='text-lg md:text-xl font-semibold'>BRUSSELS BREWERY</h1>
        </div>

        {/* Desktop Nav */}
        <div className='hidden md:flex items-center gap-8'>
          <div className='flex gap-6'>
            <a href="#shop" className='hover:text-orange-700'>Shop</a>
            <a href="#about" className='hover:text-orange-700'>About</a>
            <a href="#blog" className='hover:text-orange-700'>Blog</a>
            <a href="#locations" className='hover:text-orange-700'>Locations</a>
            <a href="#contact" className='hover:text-orange-700'>Contact</a>
          </div>
          <button className='bg-orange-950 text-white py-2 px-4 rounded hover:bg-orange-800 transition'>
            Order Online
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className='md:hidden text-orange-950'
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className='md:hidden flex flex-col gap-4 mt-4 pb-4 border-t border-orange-300 pt-4'>
          <a href="#shop" className='hover:text-orange-700' onClick={() => setIsOpen(false)}>Shop</a>
          <a href="#about" className='hover:text-orange-700' onClick={() => setIsOpen(false)}>About</a>
          <a href="#blog" className='hover:text-orange-700' onClick={() => setIsOpen(false)}>Blog</a>
          <a href="#locations" className='hover:text-orange-700' onClick={() => setIsOpen(false)}>Locations</a>
          <a href="#contact" className='hover:text-orange-700' onClick={() => setIsOpen(false)}>Contact</a>
          <button className='bg-orange-950 text-white py-2 px-4 rounded hover:bg-orange-800 transition w-full'>
            Order Online
          </button>
        </div>
      )}

    </div>
  )
}

export default Navbar