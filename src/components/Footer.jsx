import React from 'react'

const Footer = () => {
  return (
    <footer className='flex items-center justify-between lg:mt-[15%] mt-[25%] py-8 lg:px-16 px-8 border-t-[0.3px] border-[#babaff]'>
        <img className="h-10" src='.\public\images\illu-text.png'></img>
        <img className="h-8 md:inline hidden" src='.\public\images\illu-logo.png'></img>
        <div className='flex gap-4'>
            <a className='md:text-3xl text-2xl hover:text-violet-600 duration-300' href='#'><i class="bx bxl-twitter"></i></a>
            <a className='md:text-3xl text-2xl hover:text-violet-600 duration-300' href='#'><i class="bx bxl-youtube"></i></a>
            <a className='md:text-3xl text-2xl hover:text-violet-600 duration-300' href='#'><i class="bx bxl-discord"></i></a>
            <a className='md:text-3xl text-2xl hover:text-violet-600 duration-300' href='#'><i class="bx bxl-linkedin-square"></i></a>
        </div>
        </footer>
  )
}

export default Footer
