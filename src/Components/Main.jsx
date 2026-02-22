import React from 'react'

const Main = () => {
  return (
    <div className='flex flex-col-reverse md:flex-row py-10 items-center justify-between 
     min-h-[90vh] px-6 md:px-12 lg:px-18 gap-8 md:gap-0'>

      {/* Text Content */}
      <div className='flex flex-col justify-center w-full md:w-1/2 text-center md:text-left'>
        <div className='mt-0 md:mt-20'>
          <h1 className='text-3xl sm:text-4xl lg:text-5xl text-amber-950 font-medium leading-tight'>
            Brewed To Perfection,
          </h1>
          <h1 className='text-3xl sm:text-4xl lg:text-5xl text-amber-950 font-medium leading-tight'>
            Served With Love
          </h1>

          <p className='mt-5 text-sm md:text-base text-gray-700 max-w-md mx-auto md:mx-0'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero iure porro voluptates deserunt officiis? Magni!
          </p>

          <div className='flex gap-4 mt-5 justify-center md:justify-start'>
            <button className='bg-orange-950 hover:bg-orange-700 text-white px-4 py-2 text-xs rounded transition'>
              Order Online
            </button>
            <button className='border-orange-950 rounded py-2 px-4 text-xs border-2 font-medium hover:bg-orange-950 hover:text-white transition'>
              Find a Location
            </button>
          </div>
        </div>
      </div>

      {/* Image */}
      <div className='w-1/2 sm:w-1/3 md:w-1/3 flex justify-center md:justify-end'>
        <img
          className='max-h-[280px] sm:max-h-[380px] lg:max-h-[500px] object-contain w-full'
          src="https://png.pngtree.com/png-clipart/20240810/original/pngtree-flying-cup-of-coffee-with-splash-and-png-image_15739217.png"
          alt="Coffee cup"
        />
      </div>

    </div>
  )
}

export default Main