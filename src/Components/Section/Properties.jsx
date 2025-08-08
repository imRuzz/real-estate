import React, { useEffect, useState } from 'react'
import { projectsData } from '../../assets/assets'
import { motion } from "motion/react"

const Properties = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardShow, setCardShow] = useState(1);

  useEffect(() => {
    const updateCardShow = () => {
      if (window.innerWidth >= 1024) {
        setCardShow(projectsData.length);
      } else {
        setCardShow(1)
      }
    }
    updateCardShow();

    window.addEventListener('resize', updateCardShow);
    return () => window.removeEventListener('resize', updateCardShow);
  }, []);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length)
  }

  const prevProject = () => {
    setCurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : 
  prevIndex - 1)
  }

  return (
  
    <motion.div className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='properties'
    initial={{ opacity: 0, x: -200 }} transition={{ duration: 1.3 }} whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="text-center mb-5">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-black">
            Our{' '}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Properties
            </span>
          </h2>
          <p className="text-center mt-2 mx-auto text-gray-600 text-lg max-w-lg">
            Explore the best homes and properties for your lifestyle, handpicked to meet your needs and budget.
          </p>
        </div>
    
      <div className='flex justify-end items-center mb-8 '>
        <button onClick={prevProject} className='p-3 bg-gray-400 rounded mr-2 cursor-pointer' aria-label='Previous'>
          <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 19-7-7 7-7"/>
          </svg>
        </button>

        <button onClick={nextProject} className='p-3 bg-gray-400 rounded mr-2 cursor-pointer' aria-label='Next'>
          <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/>
          </svg>
        </button>
      </div>

      <div className='overflow-hidden'>
        <div className='flex gap-8 transition-transform duration-500 ease-in-out'
        style={{transform: `translateX(-${(currentIndex * 100) / cardShow}%)`}}>
            {projectsData.map((project, index) => (
              <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
                <img src={project.image} alt="project.title" className='h-[300px] mb-14' />
                <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                  <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                    <h2 className='text-xl font-semibold text-gray-800'>
                      {project.title}
                    </h2>
                    <p>
                      {project.price} | <span>{project.location}</span>
                    </p>
                  </div>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
    
    </motion.div>
  )
}

export default Properties
