import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {

  return (
    <div className='bg-[#2C3E50] fixed w-full z-30'>
      <div className="container px-8 py-6 font-bold font-sans  mx-auto  flex text-center justify-between text-white fixed-top">

        <div className='text-[32px] py-[5px]'>
          <NavLink to="">
            START FRAMEWORK
          </NavLink>
        </div>

        <ul className='flex justify-between items-center gap-8 new'>
          <li>
            <NavLink to="About">ABOUT</NavLink>
          </li>
          <li>
            <NavLink to="portfolio">PORTFOLIO</NavLink>
          </li>
          <li>
            <NavLink to="contact">CONTACT</NavLink>
          </li>
        </ul>
      </div>
    </div>
  )
}
