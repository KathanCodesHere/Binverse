import React from 'react'

const Pickup = () => {
  return (
    <div className='h-130 w-full  flex'>
        <div className='w-[50%] h-full bg-gray-300'>
            <h3 className='mt-20 ml-12 text-green-500 text-2xl font-bold'>Waste Pickup</h3>
            <h2 className='ml-10 uppercase font-impact text-7xl tracking-wider'>Your Waste <br/> Pickup Solutions</h2>
            <p className='mt-2 ml-10 text-2xl font-bold'>Smart Waste Pickup — Your Waste, Our Responsibility.</p>
            <div className='mt-8 ml-10 text-center  bg-green-400 w-[40%] p-3 font-bold text-lg rounded-lg'>Book Pickup<span className='pl-2'><i class="fa-solid fa-arrow-right "></i></span> </div>
                
        </div>
        <div className='w-[50%] h-full bg-gray-300 flex items-center justify-center'>
            <div className='w-[80%] h-[80%] '>
                <img className='w-full h-full object-cover rounded-2xl' src="https://images.unsplash.com/photo-1652739267701-2b053594c371?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
        </div>
    </div>
  )
}

export default Pickup