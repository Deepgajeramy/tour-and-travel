import React from 'react'
import natural from '../assets/images/natural.avif'
import { box } from '../pages/API/Api'
import swing from '../assets/images/swing.webp'
import river from '../assets/images/river.jpg'
import { Link } from 'react-router-dom'
import Quote from './Quote'


function About() {
  return (
    <div>
      <div className='h-100 sm:h-120 lg:h-140 bg-cover bg-bottom bg-fixed relative select-none' style={{ backgroundImage: `url(${natural})` }}>
        <div className='absolute bg-black/30 h-full w-12/12 top-0 left-1/2 -translate-x-1/2'></div>
        <div className='absolute h-full w-full flex justify-center items-end py-30'>
          <h1 className='font-bold text-white text-4xl max-[425px]:text-3xl md:text-5xl lg:text-6xl'>About Us</h1>
        </div>
      </div>
      <div className='w-full flex justify-center items-center py-16 md:py-20 select-none'>
        <div className='w-10/12'>
          <div className='bg-white grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10'>
              {box.map((data, i) => (
                <div key={i}>
                  <div className='h-72 relative rounded-3xl overflow-hidden shadow-lg border border-gray-200 bg-cover bg-center' style={{ backgroundImage: `url(${data.image})` }}>
                    <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>
                    <div className='absolute top-5 left-5 w-14 h-14 rounded-2xl bg-amber-500 flex justify-center items-center text-white text-2xl shadow-lg'>
                      {data.icon}
                    </div>
                    <div className='absolute left-5 right-5 bottom-5 text-white'>
                      <p className='font-bold text-xl md:text-2xl'>{data.title}</p>
                      <p className='mt-3 text-sm md:text-base leading-6 max-h-20 overflow-hidden' title={data.desc}>
                        {data.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <p className='text-2xl max-[425px]:text-xl md:text-3xl text-amber-500 font-bold mt-6 md:mt-20' style={{ fontFamily: "cursive" }}>welcome to pecific</p>
              <p className='mt-5 text-sm md:text-base text-gray-700 leading-relaxed'>Experience the extraordinary beauty of the Pacific with our curated travel packages. From pristine tropical beaches to lush rainforests and vibrant cultural experiences, we bring you the world's most breathtaking destinations. Our expert travel consultants ensure every moment of your journey is unforgettable, with personalized itineraries designed to match your unique travel style and preferences.</p>
              <p className='mt-3 text-sm md:text-base text-gray-700 leading-relaxed'>Whether you're seeking adventure, relaxation, or cultural immersion, Pacific destinations offer something magical for every traveler. Discover hidden gems, connect with local communities, and create memories that will last a lifetime. Let us transform your travel dreams into reality with seamless bookings, premium accommodations, and exclusive experiences you won't find anywhere else.</p>
              <div className='mt-6'>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative select-none">

        {/* Background Image */}
        <div
          className="h-125 bg-cover bg-center"
          style={{ backgroundImage: `url(${natural})` }}
        ></div>

        {/* Bottom Section */}
        <div className="bg-gray-100 pb-20 relative">
          <div className="w-10/12 mx-auto flex flex-col lg:flex-row items-center">

            {/* Left Image */}
            <div className="relative -top-20 md:-top-50 z-1 w-full max-w-100 mx-auto">
              <div
                className="w-full h-75 sm:h-100 md:h-125 border-8 border-white shadow-2xl bg-cover bg-center rounded-2xl"
                style={{ backgroundImage: `url(${swing})` }}
              ></div>
            </div>

            {/* Right Content */}
            <div className="max-w-xl md:py-20">
              <p className="text-xl">About Us</p>

              <h1 className="text-3xl max-[425px]:text-2xl md:text-4xl font-bold mt-3 leading-tight">
                Make Your Tour Memorable and Safe With Us
              </h1>

              <p className="mt-5 text-sm md:text-base text-gray-700 leading-8">
                At Pecific, we believe every journey tells a story. With over a decade of experience in the travel industry, we've crafted unforgettable experiences for thousands of travelers worldwide. Our commitment to safety, comfort, and authenticity ensures that your adventure is not just memorable, but also secure and worry-free. We partner with trusted local guides, premium accommodations, and verified service providers across every destination.
              </p>
              <p className="mt-3 text-sm md:text-base text-gray-700 leading-8">
                From thorough itinerary planning to 24/7 customer support during your travels, we handle every detail so you can focus on what matters most - creating lifelong memories with the people you love. Your satisfaction and safety are our top priorities.
              </p>
              <div className='mt-5'>
                <Link to={'/destination'} className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg">
                  Book Your Destination
                </Link>
              </div>
            </div>
          </div>
          <div className='w-full flex justify-center items-center'>
            <div className='w-10/12'>
              <Quote />
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default About