import React from 'react'
import ServiceCard from './ServiceCard'

const Services = () => {
  const cardsData=[{
    title:"Garbage Pickup",
    desc:'We provide fast, reliable garbage pickup from your doorstep — making your surroundings cleaner and greener every day!',
    imageUrl:'https://plus.unsplash.com/premium_photo-1661593369191-37cb1a55db67?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title:"Dumpster Rental",
    desc:'Affordable and hassle-free dumpster rentals for homes, businesses, and projects — delivered on time, picked up with care!',
    imageUrl:'https://plus.unsplash.com/premium_photo-1661963024527-c855211ad31d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    title:"Waste Collection",
    desc:'Reliable daily waste collection service at your doorstep — keeping your surroundings clean, safe, and eco-friendly always.',
    imageUrl:'https://plus.unsplash.com/premium_photo-1683072005067-455d56d323b4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }

]
  return (
    <div className='w-full h-170 bg-gray-300  '>
        <h3 className='pt-8 ml-12 text-green-500 text-2xl font-bold text-center'>Service Industry</h3>
        <h2 className='ml-10 mt-5 uppercase font-impact text-5xl tracking-wider text-center'>A wide range of waste <br />disposal services</h2>
        <div className='flex justify-evenly mt-5'>
            {cardsData.map((elem,index)=>{
              return(
                <ServiceCard prop={elem} key={index}/>
              )
            })}
        </div>
    </div>
  )
}

export default Services