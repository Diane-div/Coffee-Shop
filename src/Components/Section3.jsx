import { Facebook, Instagram } from 'lucide-react'
import React from 'react'

const images = [
  "https://img.freepik.com/free-photo/top-view-hot-espresso-with-brown-coffee-seeds-brown-wooden-desk-coffee-cup-drink_140725-28168.jpg?semt=ais_hybrid&w=740&q=80",
  "https://madaboutkitchen.in/wp-content/uploads/2020/04/Dolgona-Coffee-.jpg",
  "https://www.nescafe.com/in/sites/default/files/2023-11/gettyimages-1007194468-170667a_1600x849px_20200722_desk.jpg",
  "https://colombiancoffee.us/cdn/shop/articles/tips-to-recognize-good-quality-coffee-424970.png?v=1713377616&width=1024",
  "https://www.allrecipes.com/thmb/gk1cHP21-syS3M_dz1cr6DWxhfE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1165807395-2000-28ea3eaf72f34ddaa97d9a54ca0c6025.jpg"
]

const Section3 = () => {
  return (
    <div className='bg-[#3f1d07e3]'>

      {/* Social Links */}
      <div className='flex flex-wrap justify-center items-center gap-6 sm:gap-8 py-8 sm:h-[22vh]'>
        <a href="" className='hover:opacity-80 transition'>
          <div className='flex items-center text-amber-100 gap-2'>
            <Instagram size={32} />
            <div>
              <div className='text-sm sm:text-base'>#Brusselscoffee</div>
              <div className='text-xs'>@Brusselsbrewery</div>
            </div>
          </div>
        </a>

        <a href="" className='hover:opacity-80 transition'>
          <div className='flex items-center text-amber-100 gap-2'>
            <Facebook size={32} />
            <div>
              <div className='text-sm sm:text-base'>Follow Us</div>
              <div className='text-xs'>Brusselsbrewery</div>
            </div>
          </div>
        </a>
      </div>

      {/* Image Row */}
      <div className='flex'>
        {images.map((src, index) => (
          <div
            key={index}
            className={`overflow-hidden h-[200px] sm:h-[240px] md:h-[280px] flex-1
              ${index >= 2 ? 'hidden sm:block' : ''}
              ${index >= 3 ? 'hidden md:block' : ''}
            `}
          >
            <img
              className='h-full w-full object-cover hover:scale-105 transition duration-300'
              src={src}
              alt={`Coffee ${index + 1}`}
            />
          </div>
        ))}
      </div>

    </div>
  )
}

export default Section3