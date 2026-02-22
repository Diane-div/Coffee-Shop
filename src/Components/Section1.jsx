import React from 'react'
import Navbar from './Navbar'
import Main from './Main'

const Section1 = () => {
  return (
    <div className='bg-orange-200 min-h-screen w-full flex flex-col'>
        <Navbar />
        <Main />
    </div>
  )
}

export default Section1