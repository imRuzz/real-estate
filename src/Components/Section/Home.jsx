import React from 'react'
import bg from '../../assets/house-bg.jpg'
import { motion } from "motion/react"

const Home = () => {
  return (
    <div id='home'
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="h-screen w-full flex items-center justify-center text-white"
    >
      <motion.div initial={{ opacity: 0, y: 100 }} transition={{ duration: 1.5 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{once: true}} className='text-center'>
            <div className="text-5xl px-3 md:text-6xl xl:text-8xl max-w-3xl pt-20 mx-auto font-extrabold">
                Find Your Dream Home Today
            </div>

              <p className="max-w-xl px-3 mx-auto mt-6 text-base md:text-xl text-gray-300">
                    Discover the best properties in your area — whether you're buying, selling, or just exploring, we make real estate simple.
            </p>

              <div className='flex flex-col sm:flex-row sm:space-x-6 space-y-4 sm:space-y-0 mt-16 items-center justify-center'>
                <a href="" className='max-w-50 px-11 py-3 sm:px-10 sm:py-3 rounded text-sm sm:text-base text-white border border-white'>Properties</a>
                <a href="" className='max-w-50 px-11 py-3 sm:px-10 sm:py-3 rounded text-sm sm:text-base text-white bg-blue-600'>Contact Us!</a>
              </div>

          </motion.div>
      </div>
  )
}

export default Home
