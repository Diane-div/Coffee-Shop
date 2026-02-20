import React from 'react'

const Main = () => {
  return (
    <div className=' flex py-10 items-center justify-between
     h-[90vh] px-18'>
        <div className='justify-between h-full w-1/2'>
        <div className='mt-30'>
            <div className='text-5xl text-amber-950 font-medium'>
                <h1>Brewed To Perfection,</h1>
            </div>
            <div className='text-5xl text-amber-950 font-medium'>
                <h1>Served With Love
                    </h1>
            </div>
            <div className='mt-5'>
                <h4>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero iure porro voluptates deserunt officiis? Magni!</h4>
                
            </div>
            <div className='flex gap-4 mt-5'>
            <button className='bg-orange-950 hover:bg-orange-700 text-white px-4 py-2 text-xs rounded'>Order Online</button>
            <button className='border-orange-950 rounded py-2 px-4 text-xs border-2 font-medium hover:bg-orange-950 hover:text-white'>Find a Location</button>
            </div>

        </div>
        </div>
        <div className='w-1/3 flex justify-end'>
        <img className='max=h-[500px] object-contain ' src="https://png.pngtree.com/png-clipart/20240810/original/pngtree-flying-cup-of-coffee-with-splash-and-png-image_15739217.png" alt="" />
        </div>
    </div>
  )
}

export default Main