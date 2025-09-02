import React from 'react'
import pic from '../../assets/avatars.svg'

export default function Home() {
  return (
    <div className='bg-[#1ABC9C] flex flex-col items-center justify-center min-h-screen pt-24 p-10'>

        <div className='text-center w-70 justify-center '>
            <img src={pic} alt="" />
        </div>
        <div className='text-4xl text-white font-bold mt-4'>
          <h2>START FRAMEWORK</h2>
          <div className='flex items-center justify-center gap-4 mb-8 py-2'>
        <div className='w-20 h-1 bg-white '></div>
        <span className='text-white text-xl'>★</span>
        <div className='w-20 h-1 bg-white'></div>
        </div>

        
      </div>


        <h3 className='text-xl text-white '>Graphic Artist - Web Designer - Illustrator</h3>

         
    </div>
  )
}
