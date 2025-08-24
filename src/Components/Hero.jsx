import React from 'react'

const Hero = () => {
  return (
    <div className='h-135 flex'>
        <div className='w-[45%]  h-full'>
            <div className='px-8 py-8'>
                <h1 className='uppercase  font-extrabold font-impact text-7xl tracking-wide'>cleanliness <br />redefined</h1>
                <p className='mt-8  w-[75%]'>Binverse is a modern garbage cleaning startup focused on smart waste management solutions. By combining technology with sustainability, Binverse offers efficient doorstep waste collection, segregation, and eco-friendly disposal services.</p>
                <div className='mt-12'>
                  <div className='text-center  bg-green-400 w-[40%] p-3 font-bold text-lg rounded-lg'>Get Started <span className='pl-2'><i class="fa-solid fa-arrow-right "></i></span> </div>
                </div>
            </div>
        </div>
        <div className='w-[53%] h-full'>
          <div className='mt-6 flex items-center justify-between  mr-5 ml-10'>
            <div className='w-52 h-36'>
              <img className='w-full h-full object-cover rounded-4xl' src="https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
            <div className='w-52 h-36'>
              <img className='w-full h-full object-cover rounded-4xl' src="https://images.unsplash.com/photo-1667996112748-9fa4b9f5067d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
            <div className='w-42 h-36'>
              <img className='w-full h-full object-cover rounded-l-4xl' src="https://images.unsplash.com/photo-1556566304-3f8d4bc2f00b?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
          </div>
          <div className='mt-6 flex items-center justify-between  mr-5'>
            <div className='w-55 h-36'>
              <img className='w-full h-full object-cover rounded-4xl' src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
            <div className='w-55 h-36'>
              <img className='w-full h-full object-cover rounded-4xl' src="https://images.unsplash.com/photo-1605602560709-bd03f0366628?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
            <div className='w-55 h-36'>
              <img className='w-full h-full object-cover rounded-l-4xl rounded-r-2xl' src="https://images.unsplash.com/photo-1652739267757-a316c778067c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
          </div>
          <div className='mt-6 flex items-center justify-between  mr-5 ml-10'>
            <div className='w-45 h-38'>
              <img className='w-full h-full object-cover rounded-4xl' src="https://plus.unsplash.com/premium_photo-1664283229534-194c0cb5b7da?q=80&w=1080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
            <div className='w-45 h-38'>
              <img className='w-full h-full object-cover rounded-4xl' src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
            <div className='w-43 h-36'>
              <img className='w-full h-full object-cover rounded-l-4xl' src="https://plus.unsplash.com/premium_photo-1683120920540-1395e53382eb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
          </div>
        </div>
    </div>
  )
}

export default Hero