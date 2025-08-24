import React from 'react'

const About = () => {
  return (
    <div className='h-165 w-full  flex'>
        <div className='w-[50%] h-full  flex items-center justify-center'>
            <div className='w-[65%] h-[95%] border-2 rounded-2xl'>
                <img className='w-full h-full object-cover rounded-2xl' src="https://images.unsplash.com/photo-1740635313618-35636018c870?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
        </div>
        <div className='w-[50%] h-full'>
            <h3 className='mt-20 ml-12 text-green-500 text-3xl font-bold'>About Us</h3>
            <h2 className='ml-10 mt-5 uppercase font-impact text-6xl tracking-wider'>Experience in waste <br/> disposal management <br/> services</h2>
            <p className='mt-2 ml-10 text-lg '>Lorem ipsum dolor sit amet consectetur. Nam quis bibendum lacinia eu id in.<br/> Quisque porttitor tortor blandit nunc sed ac id. Mattis in nunc libero viverra.<br/> Consectetur leo nibh ac at amet.</p>
            <ul className='ml-10 mt-4'>
                <li className='text-xl font-bold mb-2'><span className='bg-green-400 px-2 py-1.2 rounded-full text-md mr-2'><i class="fa-solid fa-check text-white"></i></span>Giant Fishes Farming</li>
                <li className='text-xl font-bold mb-2'><span className='bg-green-400 px-2 py-1.2 rounded-full text-md mr-2'><i class="fa-solid fa-check text-white"></i></span>Water & Plants Filtration Systems</li>
                <li className='text-xl font-bold mb-2'><span className='bg-green-400 px-2 py-1.2 rounded-full text-md mr-2'><i class="fa-solid fa-check text-white"></i></span>Seafood Import Export</li>
                <li></li>
                <li></li>
            </ul>
            <div className='mt-10 ml-10 text-center  bg-green-400 w-[40%] p-3 font-bold text-lg rounded-lg'>Contact us </div>
        </div>
        
    </div>
  )
}

export default About