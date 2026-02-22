import { Coffee, Facebook, Instagram, Twitter } from 'lucide-react'
import React from 'react'

const Section4 = () => {
  return (
    <div className='min-h-[70vh] bg-[#110f0ff5] flex flex-col justify-between py-10 px-6 sm:px-12 md:px-20 lg:px-40 text-orange-200'>

      {/* Title */}
      <div className='flex justify-center text-3xl sm:text-4xl py-4'>
        Locations
      </div>

      {/* Locations */}
      <div className='flex flex-col sm:flex-row justify-center gap-6 sm:gap-4'>
        {['Brussels', 'Brussels', 'Brussels'].map((city, i) => (
          <div key={i} className='w-full sm:w-1/3'>
            <h1 className='font-semibold underline'>{city}</h1>
            <p className='text-sm mt-1'>Lorem ipsum dolor sit amet.</p>
          </div>
        ))}
      </div>

      {/* Brand + Newsletter */}
      <div className='flex flex-col md:flex-row gap-8 md:gap-6 mt-6'>

        {/* Brand */}
        <div className='w-full md:w-1/2'>
          <div className='flex gap-2 text-xl items-center'>
            <Coffee size={36} />
            <span>Brussels Brewery</span>
          </div>
          <p className='mt-2 text-sm'>Lorem ipsum dolor sit amet.</p>
        </div>

        {/* Newsletter */}
        <div className='w-full md:w-1/2'>
          <p className='text-sm'>Join our newsletter to receive exclusive updates, and news!</p>
          <div className='flex flex-wrap gap-2 mt-3'>
            <input
              className='border-2 rounded px-3 py-1 bg-transparent placeholder-orange-200/60 flex-1 min-w-[160px]'
              type="text"
              placeholder='Enter Your Email'
            />
            <button className='rounded px-3 py-1 bg-orange-200 text-[#110f0ff5] hover:text-orange-200 hover:bg-[#2f2828f5] border border-orange-200 transition whitespace-nowrap'>
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className='bg-orange-200 h-[1px] w-full my-6 opacity-30' />

      {/* Social + Legal */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>

        {/* Socials */}
        <div className='flex gap-3'>
          {[Instagram, Facebook, Twitter].map((Icon, i) => (
            <div key={i} className='bg-orange-200 rounded p-1 text-[#534848] hover:opacity-80 transition cursor-pointer'>
              <Icon size={20} />
            </div>
          ))}
        </div>

        {/* Legal Links */}
        <div className='flex gap-4 font-semibold text-sm'>
          <h1 className='hover:underline cursor-pointer'>Privacy</h1>
          <h1 className='hover:underline cursor-pointer'>Terms</h1>
          <h1 className='hover:underline cursor-pointer'>Cookies</h1>
        </div>

      </div>

      {/* Copyright */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mt-4 text-sm opacity-70'>
        <span>@2026 Brussels Brewery. All Rights Reserved.</span>
        <span className='font-semibold'>Powered by CMDigital</span>
      </div>

    </div>
  )
}

export default Section4