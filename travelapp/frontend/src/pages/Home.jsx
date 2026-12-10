import React, { useEffect, useState } from 'react'
import Stack from '@mui/material/Stack'
import Pagination from '@mui/material/Pagination'
import natural from '../assets/images/natural.avif'
import activities from '../assets/images/activities.avif'
import background from '../assets/images/background.png'
import swing from '../assets/images/swing.webp'
import river from '../assets/images/river.jpg'
import { block, box, blog } from '../pages/API/Api'
import { destination } from '../pages/API/Api'
import axios from 'axios'
import { API } from '../utils/api'
import { Link, useNavigate } from 'react-router-dom'
import { RiArrowRightWideFill } from "react-icons/ri";
import { PiTreePalmDuotone } from 'react-icons/pi'
import { GrLocation } from 'react-icons/gr'
import Quote from './Quote'

function Home() {
    const navigate = useNavigate();
    const [page, setPage] = useState(1)
    const [packages, setPackages] = useState([])
    const [blogs, setBlogs] = useState([])
    // const [loading, setLoading] = useState(true)
    const itemsPerPage = 4

    const fetchPackages = async () => {
        try {
            const res = await axios.get(`${API}/api/package/all`)
            setPackages(res.data.data || [])
        } catch (error) {
            console.error('Package fetch error', error)
        } finally {
            // setLoading(false)
        }
    }

    useEffect(() => {
        fetchPackages()
    }, [])

    const fetch = async () => {
        try {
            const res = await axios.get(`${API}/api/blog/all`);
            setBlogs(res.data.data);

        } catch (error) {
            console.error("failed to fech hotel", error?.message);


        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetch();
    }, [])

    const pageCount = Math.ceil(packages.length / itemsPerPage)
    const paginatedPlace = packages.slice((page - 1) * itemsPerPage, page * itemsPerPage)

    const pageCountblog = Math.ceil(blogs.length / itemsPerPage)
    const paginatedBlogs = blogs.slice((page - 1) * itemsPerPage, page * itemsPerPage)


    // if (loading) return <p className='text-center mt-15'>Loading...</p>

    return (
        <div>
            <div className='min-h-screen bg-cover bg-center flex relative bg-fixed select-none' style={{ backgroundImage: `url(${natural})` }}>
                <div className='h-full bg-black/30 -translate-x-1/2 top-0 left-1/2 w-12/12 absolute'></div>
                <div className='w-full flex justify-center items-center'>
                    <div className='w-10/12'>
                        <div className='mt-20 relative'>
                            <h1 className='text-2xl max-[425px]:text-xl md:text-3xl text-amber-500 font-bold' style={{ fontFamily: "cursive" }}>welcome to pecific</h1>
                            <p className='text-5xl max-[425px]:text-4xl md:text-7xl font-extrabold mt-3 block leading-tight max-w-130 text-white'>Discover Your Favorite Place with Us</p>
                            <p className='text-base max-[425px]:text-sm md:text-xl text-slate-200 font-semibold mt-5'>Travel to the any corner of the world, without going around in circles</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* activities part */}
            <div className='w-full flex justify-center items-center mt-10 select-none'>
                <div className='w-10/12 '>
                    <div className='bg-white grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-6 md:gap-10'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10'>
                            {box.map((data, i) => (
                                <div key={i}>
                                    <div className='h-72 relative rounded-3xl overflow-hidden shadow-lg border border-gray-200 bg-cover bg-center' style={{ backgroundImage: `url(${data.image})` }}>
                                        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>
                                        <div className='absolute top-5 left-5 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-amber-500 flex justify-center items-center text-white text-xl md:text-2xl shadow-lg'>
                                            {data.icon}
                                        </div>
                                        <div className='absolute left-5 right-5 bottom-5 text-white'>
                                            <p className='font-bold text-lg max-[425px]:text-base md:text-2xl'>{data.title}</p>
                                            <p className='mt-3 text-sm md:text-base leading-6 max-h-20 overflow-hidden' title={data.desc}>
                                                {data.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className='text-2xl max-[425px]:text-xl md:text-3xl text-amber-500 font-bold' style={{ fontFamily: "cursive" }}>welcome to pecific</p>
                            <p className='mt-5 text-sm md:text-base leading-relaxed text-gray-500'>Experience the extraordinary beauty of the Pacific with our curated travel packages. From pristine tropical beaches to lush rainforests and vibrant cultural experiences, we bring you the world's most breathtaking destinations. Our expert travel consultants ensure every moment of your journey is unforgettable, with personalized itineraries designed to match your unique travel style and preferences.</p>
                            <p className='mt-3 text-sm md:text-base leading-relaxed text-gray-500'>Whether you're seeking adventure, relaxation, or cultural immersion, Pacific destinations offer something magical for every traveler. Discover hidden gems, connect with local communities, and create memories that will last a lifetime. Let us transform your travel dreams into reality with seamless bookings, premium accommodations, and exclusive experiences you won't find anywhere else.</p>
                            <div className='mt-6'>
                                <Link to={'/destination'} className='mt-5 bg-amber-500 hover:bg-amber-600 text-white text-base md:text-xl px-4 md:px-6 py-3 rounded-lg'>Search Destination</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* select your destination */}
            <div className='py-16 md:py-20 select-none bg-cover bg-no-repeat' style={{ backgroundImage: `url(${background})`, backgroundPosition: 'center bottom -40px' }}>
                <div className='relative'>
                    <div className='text-center'>
                        <h1 className='text-amber-500 font-bold text-xl' style={{ fontFamily: "cursive" }}>pecific provide places</h1>
                        <p className='font-bold text-4xl max-[425px]:text-3xl md:text-5xl'>Select Your Destination</p>
                    </div>
                    <div className='flex justify-center items-center py-10 px-4 md:py-15'>
                        <div className='w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
                            {destination.map((data, i) => (
                                <div key={i} className='w-full max-w-70 h-80 relative rounded-2xl bg-cover bg-center group overflow-hidden mx-auto shadow-md hover:shadow-xl transition-all duration-300' style={{ backgroundImage: `url(${data.image})` }}>
                                    <p className='bg-red-600 text-white absolute left-5 top-0 text-xl px-3 py-1 rounded-md shadow'>{data.title}</p>
                                    <p className='bg-red-600 font-bold text-white absolute px-3 py-2 bottom-5 right-0 rounded-l-2xl duration-150 group-hover:scale-x-105 group-hover:-translate-x-0.5'>{data.time}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Tour destination */}
            <div className='bg-white py-16 md:py-20 w-full flex justify-center items-center select-none'>
                <div className='w-10/12'>
                    <div className='text-center'>
                        <h1 className='text-amber-500 font-bold text-xl' style={{ fontFamily: "cursive" }}>destination</h1>
                        <p className='font-bold text-4xl max-[425px]:text-3xl md:text-5xl'>Tour Destination</p>
                    </div>
                    {packages.length === 0 ? (
                        <>
                            <div className='bg-gray-50 flex flex-col mt-10 justify-center items-center rounded-4xl p-4 sm:p-6 md:p-10 border border-gray-200'>
                                <p className='text-2xl max-[425px]:text-xl md:text-3xl font-bold'>No Destinations Found</p>
                                <p className='text-gray-600 mt-3'>We could not find any destination packages right now.</p>
                            </div>
                        </>
                    )
                        :
                        (
                            <>
                                <div className='flex justify-end'>
                                    <button onClick={() => navigate('/destination')} className='mt-4 flex items-center text-gray-500 font-bold hover:scale-110 duration-300 transition-all'>View all <span><RiArrowRightWideFill className='font-bold' /></span> </button>
                                </div>
                                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-stretch gap-5 mt-2'>
                                    {paginatedPlace.map((item, i) => (
                                        <div key={item._id} className='rounded-2xl shadow-sm hover:shadow-xl group hover:-translate-y-0.5 duration-300 overflow-hidden flex flex-col'>
                                            <div className='relative w-full h-50 overflow-hidden rounded-t-2xl'>
                                                <img src={`${API}/uploads/${item.images[0]}`} alt={item.name} className='w-full h-full object-cover bg-center group-hover:scale-102 duration-300' />
                                                <p className='text-white bg-amber-500 absolute left-0 rounded-ss-2xl top-0 px-6 py-1 text-xl'>₹ {item.priceperday}/day</p>
                                            </div>
                                            <div className='bg-white rounded-b-2xl p-5 flex flex-col justify-between'>
                                                <div>
                                                    <p className='text-red-500 font-bold'>{item.totaldays} Days Tour</p>
                                                    <p className='font-bold text-xl max-[425px]:text-lg md:text-2xl group-hover:text-amber-500 leading-tight truncate'>{item.name || item.title}</p>
                                                </div>
                                                <div>
                                                    <div className='flex items-center gap-2 mt-2'>
                                                        <p className='text-gray-500'><GrLocation /></p>
                                                        <p className='font-bold text-gray-500 text-sm truncate'>{item.location}</p>
                                                    </div>
                                                    <div className='flex items-center gap-1 border-t border-gray-300 mt-2 py-1'>
                                                        <p className='text-gray-500'><PiTreePalmDuotone /></p>
                                                        <p className='text-sm text-gray-500 mt-1'>Near {item.environment}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            </>
                        )}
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
                    <div className="w-10/12 mx-auto flex flex-col lg:flex-row xl:gap-0 md:gap-0 sm:gap-10 items-center">

                        {/* Left Image */}
                        <div className="relative -top-20 md:-top-50 z-1 w-full xl:max-w-100 sm:max-w-350 mx-auto">
                            <div
                                className="w-full h-75 sm:h-100 md:h-125 border-8 border-white shadow-2xl bg-cover bg-center rounded-2xl"
                                style={{ backgroundImage: `url(${swing})` }}
                            ></div>
                        </div>

                        {/* Right Content */}
                        <div className="xl:max-w-xl sm:max-w-lg md:py-20">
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
                </div>
            </div>

            {/* our blog */}
            <div className='w-full flex justify-center items-center py-16 md:py-20 select-none'>
                <div className='w-10/12'>
                    <div className='text-center'>
                        <h1 className='text-amber-500 font-bold text-xl' style={{ fontFamily: "cursive" }}>Our Blog</h1>
                        <p className='font-bold text-4xl max-[425px]:text-3xl md:text-5xl mt-2'>Recent Post</p>
                    </div>
                    {blogs.length === 0 ? (
                        <>
                            <div className='bg-gray-50 flex flex-col mt-10 justify-center items-center rounded-4xl p-4 sm:p-6 md:p-10 border border-gray-200'>
                                <p className='text-2xl max-[425px]:text-xl md:text-3xl font-bold'>No Blogs Found</p>
                                <p className='text-gray-600 mt-3'>We could not find any blog right now.</p>
                            </div>
                        </>
                    )
                        :
                        (
                            <>
                                <div className='flex justify-end w-full'>
                                    <button onClick={() => navigate('/blog')} className='mt-4 flex items-center text-gray-500 font-bold hover:scale-110 duration-300 transition-all'>View all <span><RiArrowRightWideFill className='font-bold' /></span> </button>
                                </div>
                                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-5 mt-2'>
                                    {paginatedBlogs.map((item) => (
                                        <div key={item._id}>
                                            <div className='relative group hover:transition-all hover:-translate-y-1 duration-100'>
                                                <div className='rounded-2xl shadow-sm hover:shadow-xl group hover:-translate-y-0.5 duration-300'>
                                                    <div className='relative flex justify-center items-center h-60 overflow-hidden rounded-t-2xl'>
                                                        <img src={`${API}/uploads/${item.images[0]}`} alt="" className='h-full w-full object-cover group-hover:scale-102 duration-300' />
                                                    </div>
                                                    <div className='bg-white rounded-b-2xl p-5'>
                                                        <p className='font-bold text-xl max-[425px]:text-lg md:text-2xl group-hover:text-amber-500 truncate'>{item.name}</p>
                                                        <p className='text-sm md:text-base text-gray-500 mt-1 truncate'>{item.description}</p>
                                                        <button className='bg-amber-500 text-white font-bold rounded-lg px-4 py-2 mt-2'>Read more</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                </div>
                            </>
                        )
                    }
                    <Quote/>
                </div>
            </div>
        </div>


    )
}

export default Home