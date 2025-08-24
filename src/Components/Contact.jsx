import React from 'react'

const Contact = () => {
  return (
    <div className='h-140 w-full  flex items-center justify-center'>
        <div className='h-[85%] w-[30%] '>
            <h3 className='text-green-500 font-semibold text-lg'>Find Our Office</h3>
            <h5 className='mt-3 uppercase font-impact text-6xl tracking-wider'>Contact with <br/> the team</h5>
            <p className='text-md pt-6'>Feel free to contact us anytime for quick, reliable <br/>  support and assistance with all your questions.</p>
            <div className='w-[42%]  mt-5 h-50  flex flex-col justify-between'>
                <div className='h-[30%]  flex items-center '>
                    <i class="fa-solid fa-location-dot text-2xl ml-3"></i>
                    <div className='h-full  ml-3'>
                        <p className='text-lg font-bold'>Location</p>
                        <p className='text-md '>Vijay Nagar, Indore</p>
                    </div>
                </div>
                <div className='h-[30%] flex items-center  '>
                    <i class="fa-solid fa-phone  ml-3"></i>
                    <div className='h-full ml-3 '>
                        <p className='text-lg font-bold'>Phone</p>
                        <p className='text-md '>+911532500000</p>

                    </div>
                </div>
                <div className='h-[30%] flex items-center '>
                    <i class="fa-solid fa-location-dot text-2xl ml-3"></i>
                    <div className='h-full ml-3'>
                        <p className='text-lg font-bold'>Email</p>
                        <p className='text-md '>bin.verse@gmail.com</p>
                    </div>
                </div>
            </div>
        </div>
        <div className='h-[85%] w-[45%] bg-gray-100 rounded-3xl'>
            <h4 className='text-center text-xl mt-10 text-green-500 font-semibold'>Contact Form</h4>
            <form >
                <div className='pl-15 pt-12'>
                    <input type="text" className='w-[40%] h-10  border rounded-lg bg-white px-1' placeholder='your name'/>
                    <input type="email" className='ml-14 w-[40%] h-10 bg-white border rounded-lg px-1' placeholder='your email'/>
                </div>
                <input type="number" className='mx-15 mt-4 w-[81%] h-10 bg-white  border rounded-lg px-1' placeholder='Phone'/> <br />
                <input type="text" className='mx-15 mt-4 w-[81%] h-10 bg-white border rounded-lg px-1' placeholder='Subject' /><br />
                <textarea name="" id="" cols="30" rows="10"
                className='mx-15 mt-4 w-[81%] h-10 bg-white border rounded-lg px-1' placeholder='Message' ></textarea>
                <div className='flex items-center justify-center mt-4'>
                    <button type="submit" className='font-bold px-4 py-3 bg-green-500 text-white rounded-lg'>Send Message</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Contact