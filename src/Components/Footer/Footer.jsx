import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook,faTwitter,faLinkedinIn } from '@fortawesome/free-brands-svg-icons'; 

export default function Footer() {
  return (
    <>
      <div className='bg-[#2C3E50]  text-white  '>

        <div className='flex flex-col md:flex-row text-center justify-between py-20 px-6 mx-16 '>
          <div className='px-4 w-1/3'>
            <h3 className='font-bold text-[27px]'>LOCATION</h3>
            <p className='text-base mb-4'> 2215 John Daniel Drive</p>
            <span className='text-base'>Clark, MO 65243</span>
          </div>
          <div className='px-4 w-1/3'>
            <h3 className='font-bold text-[27px]'>
              AROUND THE WEB
            </h3>
            <ul className='flex justify-center items-center py-5' >
              <li>
              <FontAwesomeIcon icon={faFacebook} size="2x" />
              </li>
              <li>
              <FontAwesomeIcon icon={faTwitter} size="2x" />
              </li>
              <li>
              <FontAwesomeIcon icon={faLinkedinIn} size="2x" />
              </li>
              <li>
              <FontAwesomeIcon icon={faFacebook} size="2x" />
              </li>
            </ul>
          </div>
          <div className='px-4 w-1/3'>
            <h3 className='font-bold text-[27px]'>ABOUT FREELANCER</h3>
            <p className='text-base '>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>

        <div className='bg-[#1A252F] w-full text-center text-base py-6 '>
          <h4>Copyright © Your Website 2021</h4>
        </div>
      </div>
    </>
  )
}
