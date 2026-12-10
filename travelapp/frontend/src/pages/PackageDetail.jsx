import React, { useEffect, useState } from 'react'
import river from '../assets/images/river.jpg'
import axios from 'axios';
import { API } from '../utils/api';
import { TbArrowBigRight, TbBuildings } from "react-icons/tb";
import { LuTreePalm } from "react-icons/lu";
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../utils/AuthContext';
import { FaBed } from 'react-icons/fa';
import { FaCarRear } from 'react-icons/fa6';
import { RiGroupFill } from "react-icons/ri";
import { IoToday } from "react-icons/io5";
import { useSnackbar } from 'notistack';
import { startCashfreePayment } from '../utils/payment';

function PackageDetail() {
    const { enqueueSnackbar } = useSnackbar();
    const { user } = useAuth();
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [guest, setGuest] = useState(1);
    const [tour, setTour] = useState(null);
    const [userDetail, setUserDetail] = useState({
        name: '',
        email: '',
        phone: '',
        taveldate: '',
        inquiries: '',
    })

    //user detail when load
    useEffect(() => {
        if (user) {
            setUserDetail({
                name: user?.name,
                email: user?.email,
            })
        }
    }, [user]);


    let fetch = async () => {
        try {
            const res = await axios.get(`${API}/api/package/${id}`)
            setTour(res.data.data);

        } catch (error) {
            enqueueSnackbar("Error Feching Data", { varient: 'error' });

        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetch();
    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault();
        setPaymentLoading(true);
        try {
            const token = localStorage.getItem('token');
            const authHeader = { headers: { Authorization: `Bearer ${token}` } };

            const payload = {
                packageId: tour._id,
                travelDate: userDetail.taveldate,
                guests: Number(guest),
                fullName: userDetail.name,
                email: userDetail.email,
                phone: userDetail.phone,
                specialRequests: userDetail.inquiries,
                bookingType: 'package',
            };

            const res = await axios.post(`${API}/api/booking/`, payload, authHeader);

            if (res.data.success) {
                await startCashfreePayment(res.data.data._id, token);
            }
        } catch (error) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Something went wrong";
            enqueueSnackbar(message, { variant: 'error' })
            console.error(message);
        } finally {
            setPaymentLoading(false);
        }
    }

    if (loading) return <p className='text-center mt-10'>loading......</p>
    if (!tour || Object.keys(tour).length === 0) {
        return <p>No data found</p>;
    }

    const { name, description, priceperday, totaldays, maxGroupSize, images, environment } = tour;
    const totalPrice = priceperday * guest;


    return (
        <div className='select-none'>
            <div className='relative flex justify-center items-center bg-cover bg-center h-100' style={{ backgroundImage: `url(${river})` }}>
                <div className='absolute bg-black/50 h-full w-12/12 top-0 left-1/2 -translate-x-1/2'></div>
                <div className='w-full flex justify-center h-full items-end absolute py-10'>
                    <div className='w-10/12'>
                        <div className='flex'>
                            <p className='bg-amber-500 text-white font-semibold rounded-lg px-3 py-1 text-center flex items-center gap-2'><span><LuTreePalm className='text-white' /></span> Near {tour.environment}</p>
                        </div>
                        <p className='font-bold text-white text-4xl max-[425px]:text-3xl md:text-5xl block mt-2'>{name}</p>
                        <div className='flex flex-wrap items-center gap-x-5 gap-y-2 mt-3'>
                            <div className='flex items-center gap-2 text-sm md:text-lg'>
                                <span><IoToday className='text-amber-500' /></span>
                                <p className='text-slate-200 font-bold'>Total Days : {totaldays} </p>
                            </div>
                            <div className='flex items-center gap-2 text-sm md:text-lg'>
                                <span className='text-amber-500'><RiGroupFill /></span>
                                <p className='font-bold text-slate-200'>Max Group Size : {maxGroupSize}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='py-16 md:py-20 bg-gray-50'>
                <div className='w-full flex justify-center items-center'>
                    <div className='w-10/12'>
                        <div className='grid grid-cols-1 lg:grid-cols-2 justify-center gap-6 lg:gap-10'>
                            <div className='w-full min-w-0'>
                                <div className='grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-0 border border-gray-200 bg-white p-3 rounded-2xl'>
                                    <div className='md:border-e border-gray-200 text-center'>
                                        <p className='text-gray-400 font-bold text-sm'>LOADING TYPE</p>
                                        <p className='font-bold'>Premium place</p>
                                    </div>
                                    <div className='md:border-e border-gray-200 text-center'>
                                        <p className='text-gray-400 font-bold text-sm'>ENVIRONMENT</p>
                                        <p className='font-bold'>{environment}</p>
                                    </div>
                                    <div className='md:border-e border-gray-200 text-center'>
                                        <p className='text-gray-400 font-bold text-sm'>GROUP SIZE</p>
                                        <p className='font-bold'>{maxGroupSize}</p>
                                    </div>
                                    <div className='text-center'>
                                        <p className='text-gray-400 font-bold text-sm'>BASE PRICE</p>
                                        <p className='font-bold'>{priceperday}/day</p>
                                    </div>
                                </div>
                                <div className='bg-white p-5 mt-5 rounded-xl border border-gray-200'>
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
                                                    alt={name}
                                                    className="w-full h-50 object-cover rounded-3xl cursor-pointer hover:opacity-90 transition"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className='bg-white p-3 rounded-2xl mt-5 border border-gray-200'>
                                    <p className='font-bold text-2xl'>Package overview</p>
                                    <p className='text-gray-600 mt-1 block bg-gray-50 p-3 rounded-xl'>{description}</p>
                                </div>
                            </div>
                            {user ? (
                                <div className='bg-white rounded-2xl w-full min-w-0 h-auto border border-gray-200'>
                                    <div className='bg-amber-500 flex justify-between items-center rounded-t-2xl p-4'>
                                        <p className='font-bold text-white text-[16px]'>TOTAL DAY RATE</p>
                                        <p className='font-bold text-white text-2xl max-[425px]:text-xl md:text-4xl'>₹ {priceperday}<span className='text-sm text-gray-50'>/day</span></p>
                                    </div>
                                    <form onSubmit={handleSubmit} className='p-5 '>
                                        <div className='border-b border-gray-300'>
                                            <p className='text-sm border-b border-gray-300 font-bold uppercase mt-4 pb-2'>traveller detailes</p>
                                            <div className='mt-3'>
                                                <label className='font-bold uppercase text-sm text-gray-500'>billing name</label>
                                                <input type="text" name='name' value={userDetail.name} onChange={(e) => {
                                                    const { name, value } = e.target;
                                                    setUserDetail(prev => ({ ...prev, [name]: value }));
                                                }} className='text-gray-500 mt-1 w-full py-1 px-2 rounded-xl border border-gray-300 bg-gray-50 outline-0  hover:outline-1 hover:outline-amber-500' required />
                                            </div>
                                            <div className='mt-3'>
                                                <label className='font-bold uppercase text-sm text-gray-500'>email address</label>
                                                <input type="email" name='email' value={userDetail.email} onChange={(e) => {
                                                    const { name, value } = e.target;
                                                    setUserDetail(prev => ({ ...prev, [name]: value }));
                                                }} className='text-gray-500 mt-1 w-full py-1 px-2 rounded-xl border border-gray-300 bg-gray-50 outline-0  hover:outline-1 hover:outline-amber-500' disabled />
                                            </div>
                                            <div className='mt-3'>
                                                <label className='font-bold uppercase text-sm text-gray-500'>phone number</label>
                                                <input type="tel" name='phone' value={userDetail.phone} onChange={(e) => {
                                                    const { name, value } = e.target;
                                                    setUserDetail(prev => ({ ...prev, [name]: value }));
                                                }} placeholder='ex. +91 1234567890' maxLength={10} className='mt-1 w-full py-1 px-2 rounded-xl border border-gray-300 bg-gray-50 outline-0  hover:outline-1 hover:outline-amber-500' required />
                                            </div>
                                            <div className='mt-3 grid grid-cols-2 justify-between items-center gap-2'>
                                                <div>
                                                    <label className='font-bold uppercase text-sm text-gray-500'>travel date</label>
                                                    <input type="date" name='taveldate' value={userDetail.taveldate} onChange={(e) => {
                                                        const { name, value } = e.target;
                                                        setUserDetail(prev => ({ ...prev, [name]: value }));
                                                    }} min={new Date().toISOString().split('T')[0]} className='mt-1 w-full py-1 px-2 rounded-xl border border-gray-300 bg-gray-50 outline-0 hover:outline-1 hover:outline-amber-500' required />
                                                </div>
                                                <div>
                                                    <label className='font-bold uppercase text-sm text-gray-500'>guest count</label>
                                                    <input type="number" name='guest' value={guest} onChange={(e) => setGuest(e.target.value)}
                                                        min={1} className='mt-1 w-full text-gray-500  py-1 px-2 rounded-xl border border-gray-300 bg-gray-50 outline-0  hover:outline-1 hover:outline-amber-500' required />
                                                </div>
                                            </div>
                                            <div className='mt-3 mb-2'>
                                                <label className='font-bold uppercase text-sm text-gray-500'>inquiries</label>
                                                <textarea placeholder='your package relate request..' name='inquiries' value={userDetail.inquiries} onChange={(e) => {
                                                    const { name, value } = e.target;
                                                    setUserDetail(prev => ({ ...prev, [name]: value }));
                                                }} className='mt-1 w-full py-1 px-2 rounded-xl border border-gray-300 bg-gray-50 outline-0  hover:outline-1 hover:outline-amber-500' required></textarea>
                                            </div>
                                            <div className='flex justify-between items-center mt-3 mb-2'>
                                                <p className='font-bold uppercase text-sm text-gray-500'>total price</p>
                                                <p className='text-amber-500 font-bold text-3xl max-[425px]:text-2xl md:text-4xl'>₹ {Number(totalPrice).toFixed(2)} </p>
                                            </div>
                                        </div>
                                        <button type="submit" disabled={paymentLoading} className='w-full text-white bg-amber-500 hover:bg-amber-600 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl py-2 mt-3 text-xl flex justify-center items-center gap-2'>
                                            {paymentLoading ? 'Opening payment...' : 'Pay and submit request'}
                                            {!paymentLoading && <span><TbArrowBigRight /></span>}
                                        </button>
                                    </form>
                                </div>
                            ) :
                                (
                                    <div className='bg-white rounded-2xl h-auto w-full min-w-0 pb-6 border border-gray-200'>
                                        <div className='bg-amber-500 flex justify-between items-center rounded-t-2xl p-4'>
                                            <p className='font-bold text-white'>TOTAL DAY RATE</p>
                                            <p className='font-bold text-white text-3xl max-[425px]:text-2xl md:text-5xl'>₹ {tour.priceperday}<span className='text-sm text-gray-200'>/day</span></p>
                                        </div>
                                        <div className='w-full flex justify-center items-center mt-15'>
                                            <p><TbBuildings className='text-4xl md:text-5xl text-amber-500' /></p>
                                        </div>
                                        <div className='text-center mt-3 '>
                                            <p className='font-bold'>Sign in to book stay</p>
                                            <p className='font-bold mt-1 text-gray-500 px-9'>Please in to your accounts to select  check-in dates, price and book hotel</p>
                                            <div className='flex px-10 mt-10'>
                                                <Link to={'/login'} className='w-full text-white font-bold bg-amber-500 text-lg md:text-xl text-center rounded-2xl py-2 shadow-gray-300 hover:-translate-y-0.5 duration-100 hover:shadow-lg cursor-pointer'>Sign in account</Link>
                                            </div>
                                        </div>
                                    </div>
                                )}
                        </div>
                    </div>
                </div >
            </div >
        </div >
    )
}

export default PackageDetail;