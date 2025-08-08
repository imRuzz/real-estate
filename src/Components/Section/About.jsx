import React from 'react';
import about from '../../assets/about.jpg';
import aboutus from '../../assets/aboutus.jpg';
import { motion } from "motion/react"

const About = () => {
  return (
    <motion.div
      id="about"
      className="container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
      initial={{ opacity: 0, x: 100 }} transition={{ duration: 1 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{once: true}}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            About{' '}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Us
            </span>
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Honest guidance. Local expertise. Helping you find your perfect space with confidence and care.
          </p>
        </div>

        {/* About Details Block 1 */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-20">
          {/* Image */}
          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={aboutus}
              alt="Our Team"
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>

          {/* Description */}
          <div className="w-full md:w-1/2 text-gray-800 text-lg sm:text-xl leading-relaxed">
            <h3 className="text-2xl font-bold mb-4">Who We Are</h3>
            <p className="text-justify">
              We are a passionate team of real estate professionals committed to putting people first. With years of experience in the local market, we take pride in guiding individuals and families through buying, selling, or renting their homes with trust and ease.
            </p>
          </div>
        </div>

        {/* About Details Block 2 */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-10">
          {/* Description */}
          <div className="w-full md:w-1/2 text-gray-800 text-lg sm:text-xl leading-relaxed">
            <h3 className="text-2xl font-bold mb-4">What We Do</h3>
            <p className="text-justify">
              From property listings to negotiations and paperwork, we provide complete real estate services tailored to your needs. Whether you’re a first-time buyer, seasoned investor, or someone looking for the right rental, we’re here to simplify the process and protect your interests every step of the way.
            </p>
          </div>

          {/* Image */}
          <div className="w-full md:w-[400px] rounded-2xl overflow-hidden shadow-lg">
            <img
              src={about}
              alt="Our Work"
              className="w-full h-auto object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
