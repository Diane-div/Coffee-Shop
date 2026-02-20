import { Facebook, Instagram } from 'lucide-react'
import React from 'react'

const Section3 = () => {
  return (
    <div className='bg-[#3f1d07e3] h-[70vh]'>
        <div className='flex justify-center items-center gap-8 h-[22vh]'>
            <a href="">
                <div className='flex h-min text-amber-100 gap-2'>
                    <div className='font-extrabold'><Instagram size={42}/></div>
            <div>
            <div className=''>#Brusselscoffee</div>
            <div className='text-xs'>@Brusselsbrewery</div>
            </div>
                </div>
            
            </a>
            <a href="">
                <div className='flex h-min text-amber-100 gap-2'>
                    <div className='font-extrabold'><Facebook size={42}/></div>
            <div>
            <div className=''>Follow Us</div>
            <div className='text-xs'>Brusselsbrewery</div>
            </div>
                </div>
            
            </a>
            
        </div>
        <div className='flex h-full'>
            <div className='h-[70%] bg-blue-700 w-[65%] overflow-hidden object-cover'>
                <img className='h-full w-full object-cover'src="https://img.freepik.com/free-photo/top-view-hot-espresso-with-brown-coffee-seeds-brown-wooden-desk-coffee-cup-drink_140725-28168.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className='h-[70%] bg-blue-700 w-[65%] overflow-hidden object-cover'>
                <img className='h-full w-full object-cover'src="https://madaboutkitchen.in/wp-content/uploads/2020/04/Dolgona-Coffee-.jpg" alt="" />
            </div>
            <div className='h-[70%] bg-blue-700 w-[65%] overflow-hidden object-cover'>
                <img className='h-full w-full object-cover'src="https://www.nescafe.com/in/sites/default/files/2023-11/gettyimages-1007194468-170667a_1600x849px_20200722_desk.jpg" alt="" />
            </div>
            <div className='h-[70%] bg-blue-700 w-[65%] overflow-hidden object-cover'>
                <img className='h-full w-full object-cover'src="https://colombiancoffee.us/cdn/shop/articles/tips-to-recognize-good-quality-coffee-424970.png?v=1713377616&width=1024" alt="" />
            </div>
            <div className='h-[70%] bg-blue-700 w-[65%] overflow-hidden object-cover'>
                <img className='h-full w-full object-cover'src="https://www.allrecipes.com/thmb/gk1cHP21-syS3M_dz1cr6DWxhfE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1165807395-2000-28ea3eaf72f34ddaa97d9a54ca0c6025.jpg" alt="" />
            </div>
        </div>
    </div>
  )
}

export default Section3