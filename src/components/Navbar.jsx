
import React from 'react'

const Navbar = ({ toggleTheme, isDarkMode }) => {   
  return (
    <nav className='bg-slate-800 text-white py-[2px]'>
      <div className="mycontainer flex justify-between items-center px-4 h-14 py-3">
        <div className="logo font-bold text-white text-[28px] ml-4 md:ml-[117px]">
          <span className="text-green-700"></span>
          Vault
          <span className="text-green-700">X</span>
        </div>

        <div className="flex items-center gap-3 md:gap-5 mr-4 md:mr-[45px]">
          {/* GitHub Button */}
          <a href='https://github.com/anirudh-731' target='_blank'>
            <button className='text-white bg-green-700 flex justify-center items-center px-2 my-5 rounded-full ring-1 ring-white'>
              <img className='invert p-1 w-9' src="/icons/github.svg" alt="" />
              <span className='font-bold px-[3px]'>Github</span>
            </button>
          </a>

          {/* Dark Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className='bg-slate-800 text-white px-3 py-1 mt-[2px] rounded-full hover:bg-slate-900 transition-all'
          >
            {isDarkMode ? <img className='w-7' src="icons/sun.png" alt="" /> : <img className='w-7' src="icons/moon.png"  alt="" /> }
          </button>

        </div>
      </div>
    </nav>
  )
}

export default Navbar

