import React, { useEffect, useState } from 'react'
import river from '../assets/images/river.jpg'
import axios from 'axios';
import { API } from '../utils/api';
import { useParams } from 'react-router-dom';
import { TbBuildings, TbClock } from "react-icons/tb";
import { Link } from 'react-router-dom'
import { HiMiniCalendarDateRange } from "react-icons/hi2";
import { BiCalendar, BiUser } from 'react-icons/bi';

function BlogDetail() {
    const navigate = useParams();
    const { id } = useParams();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    let fetch = async () => {
        try {
            const res = await axios.get(`${API}/api/blog/${id}`)
            setData(res.data.data);

        } catch (error) {
            alert("Error Feching Data");

        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetch();
    }, [id])

    if (loading) return <p className='text-center mt-10'>loading amazing article...</p>
    if (data.length < 0) {
        return <p className='text-center mt-10'>No data found</p>
    }

    const { images } = data;
    const date = new Date(data.date || data.createdAt);
    const formattedDate = date.toLocaleDateString('default', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    return (
        <>
            <div className='relative flex justify-center items-center bg-cover bg-center h-100 select-none' style={{ backgroundImage: `url(${API}/uploads/${data.images[0]})` }}>
                {/* <img src={`${API}/uploads/${data.image}`} alt={data.name} className='abdolute top-0 bottom-0 left-0 right-0 border'/> */}
                <div className='absolute bg-black/50 h-full w-12/12 top-0 left-1/2 -translate-x-1/2'></div>
                <div className='flex flex-col justify-end items-center w-full h-full py-10 absolute'>
                    <p className='font-bold text-white text-4xl max-[425px]:text-3xl md:text-5xl max-w-10/12 block text-center'>{data.name}</p>
                    <div className='flex flex-wrap justify-center items-center mt-3 gap-x-3 gap-y-1 lg:gap-x-7 px-3'>
                        <p className='font-semibold text-[15px] md:text-lg text-white mt-2 flex items-center gap-1'><HiMiniCalendarDateRange className='text-red-500' />{formattedDate}</p>
                        <p className='font-semibold text-[15px] md:text-lg text-white mt-2 flex items-center gap-1'><BiUser className='text-red-500' /> By Pecific Team</p>
                        <p className='font-semibold text-[15px] md:text-lg text-white mt-2 flex items-center gap-1'><TbClock className='text-red-500' /> 5 min read</p>
                    </div>
                </div>
            </div>
            <div className='py-16 md:py-20 bg-gray-50 select-none'>
                <div className='w-full flex justify-center items-center'>
                    <div className='w-10/12'>
                        <div className='grid grid-cols-1 lg:grid-cols-2 justify-center gap-6 md:gap-8 lg:gap-10'>
                            <div className='w-full min-w-0'>
                                <div className='bg-white p-4 sm:p-6 md:p-10 rounded-4xl shadow-xl'>
                                    <div>
                                        {/* First Image */}
                                        {images?.length >= 1 && (

                                            <img
                                                src={`${API}/uploads/${images[0]}`}
                                                alt={name}
                                                className={`${images?.length === 1 ? "h-full" : images?.length > 1 ? "h-70" : ""} rounded-2xl w-full object-cover bg-center`}
                                            />
                                        )}

                                        {/* Second & Third Images */}
                                        <div className={`${images.length === 2 ? "w-full" : images.length > 2 ? "grid grid-cols-2" : ""} gap-4 mt-4`}>
                                            {images.slice(1).map((img, index) => (
                                                <img
                                                    key={index}
                                                    src={`${API}/uploads/${img}`}
                                                    alt=""
                                                    className="w-full h-50 object-cover rounded-3xl cursor-pointer hover:opacity-90 transition"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className='mt-3 font-bold text-xl block'>{data.description}</p>
                                    <blockquote className="border-l-4 border-red-500 bg-brand-light/35 bg-gradient-to-l from-red-300/10 to-white p-6 rounded-r-xl italic font-semibold text-slate-800 text-left my-8 select-none relative overflow-hidden">
                                        <span className="absolute -top-6 -left-2 text-red-100 font-serif text-[6rem] sm:text-[8rem] lg:text-[180px] leading-none pointer-events-none">“</span>
                                        <p className="relative z-5 text-slate-700 font-medium">
                                            "Travel is not about finding yourself, it's about realizing how much of the world you have yet to discover."
                                        </p>
                                        <cite className="block text-xs font-bold uppercase tracking-wider text-brand-coral mt-3 not-italic">— Pacific Travel Editorial</cite>
                                    </blockquote>

                                    <p className="font-medium text-left">
                                        Our advisors recommend planning at least three months in advance for this destination. Check our destination detail guides for transport arrangements, visa requirements, and curated local guide directories to plan your custom travel itinerary perfectly.
                                    </p>
                                </div>
                            </div>
                            <div>
                                <div className="bg-white p-8 h-70 rounded-3xl border border-slate-100 shadow-sm text-center space-y-4">
                                    <div className="w-20 h-20 rounded-full overflow-hidden mx-auto border-2 border-brand-coral shadow-sm">
                                        <img
                                            src="https://img.magnific.com/free-photo/outdoor-shot-young-caucasian-man-with-beard-relaxing-open-air-surrounded-by-beautiful-mountain-setting-rainforest_273609-1855.jpg?semt=ais_test_b&w=740&q=80"
                                            alt="Author Profile"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-extrabold text-slate-800">Jeniffer Paul</h4>
                                        <span className="text-xs font-bold text-brand-coral uppercase tracking-wider">Chief Travel Advisor</span>
                                    </div>
                                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                                        Sarah has traveled to over 50 countries, documenting tropical hidden gems, luxury chalets, and trekking paths across the planet.
                                    </p>
                                </div>

                                {/* Need Assistance card */}
                                <div className="bg-red-500 mt-10 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden select-none">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-8 -translate-y-8 pointer-events-none"></div>
                                    <div className="relative z-10 space-y-4 text-left">
                                        <h4 className="text-xl font-bold">Dreaming of a Vacation?</h4>
                                        <p className="text-white/80 text-xs leading-relaxed font-semibold">
                                            Get in touch with Sarah or any of our expert destination coordinators to customize packages, resolve itinerary revisions, or manage group flight transfers!
                                        </p>
                                        <Link
                                            to="/contact"
                                            className="bg-white hover:bg-slate-50 text-red-500 font-extrabold text-xs uppercase px-6 py-3 rounded-xl shadow-md transition-all inline-block select-none transform hover:-translate-y-0.5"
                                        >
                                            Contact Advisors
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BlogDetail