import React from 'react'
import { Link } from 'react-router-dom'
const Menu = () => {
  return (
    <div className=' w-full h-20 flex items-center justify-between p-3'>
        <div className=' w-55 h-[80%] flex items-center justify-center gap-3'>
            <div><i className="fa-solid fa-van-shuttle text-xl"></i></div>
            <div className='uppercase font-extrabold text-3xl'><Link to='/'>Bin.<span className='text-green-500'>verse</span></Link></div>
        </div>
        <div className='w-130 h-[80%] flex items-center justify-between text-lg font-semibold'>
            <div><Link to='/'>Home</Link></div>
            <div><Link to='/about'>About</Link></div>
            <div><Link to='/services'>Services</Link></div>
            <div><Link to='/contact'>Contact</Link></div>
        </div>
        <div className=' w-50 h-[80%]'>
            <div className='bg-green-500 h-full flex items-center font-semibold justify-center text-white'>Request a Pickup</div>
        </div>
    </div>
  )
}

export default Menu