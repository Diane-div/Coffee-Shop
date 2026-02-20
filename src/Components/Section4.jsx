import { Coffee, Facebook, Instagram, Twitter, Wheat } from 'lucide-react'
import React from 'react'

const Section4 = () => {
  return (
    <div className='h-[70vh] bg-[#110f0ff5]'>
        <div className='flex h-[25%] justify-center text-orange-200 text-4xl items-center'>
        Locations
        </div>
        <div className='flex h-[20%] justify-center text-orange-200 items-center gap-4 px-40'>
            <div className='w-1/3 h-[90%]'>
            <h1 className=' font-semibold'><u>Brussels</u></h1>
            <p className='text-sm'>Lorem ipsum dolor sit amet.</p>

            </div>
            <div className=' w-1/3 h-[90%]'> <h1 className=' font-semibold'><u>Brussels</u></h1>
            <p className='text-sm'>Lorem ipsum dolor sit amet.</p></div>
            <div className='w-1/3 h-[90%]'><h1 className=' font-semibold'><u>Brussels</u></h1>
            <p className='text-sm'>Lorem ipsum dolor sit amet.</p></div>
        </div>
        <div className='justify-center flex items-center h-[30%] px-40 gap-6 text-orange-200'>
            <div className='h-[90%] w-1/2 '>
            <div className='flex gap-2 text-xl '>
            <div><Coffee size={40}/></div>
            <div>Brussels Brewery                           </div>
            </div>
            <p>Lorem ipsum dolor sit amet.</p>

            </div>
            <div className='h-[90%] w-1/2'>
            <div>Join our newsletter to receive exclusive updates, and news!</div>
            <div className='flex gap-2 text-sm mt-3'>
            <input className='border-2 rounded px-3 py-1' type="text" placeholder='Enter Your Email' />
            <button className=' rounded px-3 py-1 bg-orange-200 text-[#110f0ff5] hover:text-orange-200 hover:bg-[#2f2828f5]'>Subscribe</button>
            </div>
            </div>
        </div>
        <div className='justify-center flex items-center h-[10%] px-40 gap-6 text-orange-200'>
            <div className='flex gap-3 h-[50%] w-1/2'>
            <div className='bg-orange-200 rounded h-full text-[#534848]'><Instagram /></div>
            <div className='bg-orange-200 rounded h-full text-[#534848]'><Facebook /></div>
            <div className='bg-orange-200 rounded h-full text-[#534848]'><Twitter /></div>
            </div>
            <div className=' h-[50%] w-1/3 flex gap-3 font-semibold place-items-end'>
            <h1>Privacy</h1> 
            <h1>Terms</h1>
            <h1>Cookies</h1>
            </div>

        </div>
        
        <div className='bg-orange-200 h-[0.3%] w-2/3 ml-40'></div>

        <div className='justify-center flex items-center h-[10%] px-40 gap-6 text-orange-200'>
            <div className='flex gap-3 h-[50%] w-1/2'>
            @2026 Brussels Brewery. All Rights Reserved.</div>
            <div className=' h-[50%] w-1/3  font-semibold place-items-end'>
            Powered by CMDigital
            </div>

        </div>
    </div>
  )
}

export default Section4