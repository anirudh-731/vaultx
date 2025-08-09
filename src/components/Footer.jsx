import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center py-[2.1px] w-full'>
            <div className="logo font-bold text-white text-[22px]">
                Vault
                <span className="text-green-700">X</span>   
            </div>
            <div className='flex justify-center items-center text-[15px]'> Created with <img className='w-4 mx-2' src="icons/heart.png" alt="" /> by Anirudh </div>
        </div>
    )
}

export default Footer 