import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='bg-gray-700 h-10 flex justify-between text-base text-white'>
        <div className=' h-full w-120 ml-15 flex items-center justify-between' id='div-l'>
          <div className='font-bold '><i className="fa-solid fa-envelope text-green-400"></i> <span className='font-normal'>Email:</span>  bin.verse@gmail.com</div>
          <div className='font-bold '><i className="fa-solid fa-location-dot text-green-400"></i><span className='font-normal'> Address:</span> Vijay Nagar, Indore</div>
        </div>
        <div className=' h-full w-100 mr-15 flex items-center justify-between' id='div-r'>
          <div><Link to='/login'>Login</Link></div>
          <div><i className="fa-brands fa-facebook-f"></i></div>
          <div><i className="fa-brands fa-x-twitter"></i></div>
          <div><i className="fa-brands fa-linkedin-in" ></i>
          </div>
        </div>
    </div>
  )
}

export default Navbar