import React from 'react'

function ProjectCard() {
    return (
        <div className='w-full  p-10 rounded-2xl h-screen bg-litebeige'>
            <div className='w-full rounded-2xl p-5 h-full bg-white/40'>
                <div className="w-full h-full lg:h-full flex flex-col lg:flex-row gap-2">

                    {/* Left Column */}
                    <div className="w-full m-2 h-1/2 lg:h-full lg:w-1/2 flex flex-col gap-3">
                        <div className="h-2/3 text-2xl text-white p-5 bg-black rounded-2xl">
                            img
                        </div> 

                        <div className="h-1/3 text-2xl text-blue-800 bg-yellow-300 rounded-2xl flex justify-center items-center">
                            react
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="w-full h-1/2 lg:h-full lg:w-1/2 text-white rounded-2xl m-2 bg-blue-300 p-5 text-2xl font-SSNotch">
                        Hi
                    </div>

                </div>



            </div>
        </div>
    )
}

export default ProjectCard