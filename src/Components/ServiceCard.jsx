import React from 'react'

const ServiceCard = ({prop}) => {
  return (
    <div className='py-8 px-3 relative bg-white w-85 h-100 flex flex-col items-center justify-between rounded-b-4xl rounded-t-lg '>
        <div className='w-75 h-45 '>
            <img className=' w-full h-full object-cover rounded-b-4xl rounded-t-lg' src={prop.imageUrl} alt="" />
        </div>
        <div>
            <h4 className='text-center text-2xl font-bold text-green-500'>{prop.title}</h4>
            <p className='text-center pt-2'>{prop.desc}</p>
        </div>
        <div className='w-15 h-15 bg-gray-100 group hover:bg-green-500 rounded-full absolute bottom-[-40px] left-1/2 transform -translate-x-1/2 flex items-center justify-center transition-all ease-in-out duration-[750ms]'>
        <i class="fa-solid fa-arrow-right text-black group-hover:text-white text-3xl"></i>
        </div>
    </div>
  )
}

export default ServiceCard