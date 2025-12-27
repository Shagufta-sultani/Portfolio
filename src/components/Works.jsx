import React from 'react'
import { projectData } from '../assets/asstes'

const Works = () => {
  return (
    <div id='work' className='py-20'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl sm:text-5xl font-bold 
            text-slate-700 mb-4'>Featured
            <span className='text-teal-600'>Projects</span>
            </h2>
            <p className='text-xl max-w-3xl mx-auto'>Cutting-edge web
                applications built with modern technologies.</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-12'>
            {
                projectData.map((project, index)=>(
                    <div key={index} className='group rounded 
                    overflow-hidden hover:shadow-lg transition
                    cursor-pointer border border-gray-200
                    hover:-translate-y-1 duration-300'>
                        <div className='relative flex items-center
                        justify-center'>
                            <img className='group-hover:opacity-100'
                            src={project.image} alt="" />
                        </div>
                        <div className='p-6'>
                          <h3 className='text-xl font-bold mb-2'>
                            {project.title}</h3>
                          <p className='text-xl font-slate-900 text-sm'>
                            {project.description}
                          </p>
                          <div className='flex flex-wrap gap-2 mt-6'>
                            {project.tech.map((language, index) =>(
                              <span key={index} className='px-4 
                              py-1 bg-gray-100 text-xs font-semibold rounded-full'>
                                {language}
                              </span>
                            ))}
                          </div>
                        </div>

                        <a class="flex items-center gap-2 text-teal-800 font-semibold
                         pl-6 pb-6 cursor-pointer" href="">
                          View Project
                          <svg stroke="currentColor" fill="currentColor" stroke-width="0"
                           viewBox="0 0 448 512" class="text-sm" height="1em" width="1em"
                            xmlns="http://www.w3.org/2000/svg">
                            <path d="M438.6 278.6c12.5-12.5
                             12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 
                             45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4
                              393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z">
                                </path>
                          </svg>
                       </a>
                    </div>
                ))
            };
        </div>
     </div>
    </div>
  );
};

export default Works
