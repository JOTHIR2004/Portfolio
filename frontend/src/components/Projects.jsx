import React from 'react'
import ProjectCard from './ProjectCard'
const Projects = () => {
  return (
    <div>
      {/* Title */}
      <div className='flex justify-center items-center m-15'>
        <h1 className='text-yellow-400 font-orbitron text-4xl'>PROJECTS</h1>
      </div>
      <div className="flex flex-col justify-center items-center lg:flex-row lg:flex-wrap lg:justify-between gap-5 lg:gap-25">
        <ProjectCard/>
        <ProjectCard/>
      </div>
    </div>

  )
}

export default Projects