import React from 'react'
import Abtcard from './Abtcard.jsx'
const About = () => {
  return (
    <div className='flex flex-col justify-between h-screen w-full text-2xl text-yellow-400 gap-4'>

      {/* Title */}
      <div className='flex justify-center items-center m-10'>
        <h1 className='text-yellow-400 font-orbitron text-4xl'>ABOUT ME</h1>
      </div>

      {/* Card 1 → Slide from left */}
        <Abtcard direction="left" >
          <h3 className='font-sans p-5 text-gray-50'>Currently pursuing a Bachelor of Technology</h3>
          <h3 className='font-sans p-5 text-yellow-400'>Computer Science and Business Systems </h3>
        </Abtcard>


      {/* Card 2 → Slide from right */}
      <div className="md:flex md:justify-end">
        <Abtcard direction="right">Thiagarajar College of Engineering, focusing on gaining comprehensive knowledge in software development, business systems, and emerging technologies.</Abtcard>
      </div>

      {/* Card 3 → Slide from left */}
      <Abtcard direction="left">card3</Abtcard>
      


    </div>
  )
}

export default About
