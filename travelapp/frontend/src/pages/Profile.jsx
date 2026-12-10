import React, { useEffect } from 'react'
import { useAuth } from '../utils/AuthContext'
import { useState } from 'react';
import axios from 'axios';
import { API } from '../utils/api'
import { FaCheckCircle } from "react-icons/fa";
import { FaCalendar, FaCalendarAlt } from 'react-icons/fa';
import { LuCompass } from "react-icons/lu";
import { useSnackbar } from 'notistack';

function Profile() {
    const { enqueueSnackbar } = useSnackbar();
    const { user, setUser } = useAuth();
    const [tab, setTab] = useState('profile');
    const [bookingDetail, setBookingDetail] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        name: "",
        email: "",
    });
    const userId = user?.id || user?._id;

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const fechBooking = async () => {
        try {
            const token = localStorage.getItem('token');
            const authHeader = { headers: { Authorization: `Bearer ${token}` } };
            const res = await axios.get(`${API}/api/booking/mybookings`, authHeader);
            setBookingDetail(res.data.data);
        } catch (error) {
            alert("Error Fetching Data");
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fechBooking();
    }, []);

    useEffect(() => {
        const fetchProfile = async () => {
            if (!userId) {
                setLoading(false);
                return;
            }

            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`${API}/api/user/${userId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const profileData = res.data?.data;
                setForm({
                    name: profileData?.name || '',
                    email: profileData?.email || ''
                });
            } catch (error) {
                enqueueSnackbar('Failed to fetch profile details',{varient:'error'});
                console.error(error.message || error?.response?.data?.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, [userId])

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!userId) {
            enqueueSnackbar('User not logged in',{variant:'error'});
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const res = await axios.put(`${API}/api/user/${userId}`, {
                name: form.name,
                email: form.email
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.status === 200) {
                const updatedUser = res.data?.data;
                const nextUser = { ...(user || {}), ...updatedUser };
                setUser(nextUser);
                localStorage.setItem('user', JSON.stringify(nextUser));
                enqueueSnackbar('Profile updated successfully',{variant:'success'});
            }
        } catch (error) {
            enqueueSnackbar(error?.response?.data?.message || 'Failed to update profile',{variant:'error'});
        }
    }

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div></div>;
    }

    const colors = [
        "bg-red-500",
        "bg-rose-500",
        "bg-cyan-500",
        "bg-amber-700",
        "bg-sky-500",
        "bg-pink-500",
    ];

    const color =
        colors[(user?.name?.charCodeAt(0) || 0) % colors.length];


    return (
        <>
            <div className="min-h-screen bg-gray-200 px-4 py-16 sm:px-6 md:px-0 md:py-20">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-5 mt-10">
                        <h1 className='text-2xl max-[425px]:text-xl md:text-3xl text-amber-500 font-bold' style={{ fontFamily: "cursive" }}>Account Center</h1>
                        <p className='text-4xl max-[425px]:text-3xl md:text-5xl text-gray-800 font-bold mt-1'>My Profile</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg overflow-hidden md:flex">

                        {/* Sidebar */}
                        <div className="w-full md:w-1/4 bg-gray-900 text-white p-8">
                            <div className="flex flex-col items-center">
                                <p className={`${color} text-white font-bold text-3xl md:text-4xl w-20 h-20 md:w-24 md:h-24 rounded-full uppercase flex justify-center items-center`}>{user?.name?.[0] || 'U'}</p>
                                <h3 className="mt-6 text-xl font-semibold text-center">{user?.name || 'John Doe'}</h3>
                                <p className="text-gray-400 text-sm mt-2 text-center">{user?.email || 'john@example.com'}</p>
                            </div>

                            <ul className="mt-10 space-y-2">
                                <li
                                    onClick={() => setTab('profile')}
                                    className={`px-4 py-3 rounded-lg cursor-pointer transition font-medium ${tab === 'profile' ? 'bg-amber-500 text-white' : 'text-gray-300 hover:bg-gray-800'}`}
                                >
                                    👤 My Profile
                                </li>

                                <li
                                    onClick={() => setTab('history')}
                                    className={`px-4 py-3 rounded-lg cursor-pointer transition font-medium ${tab === 'history' ? 'bg-amber-500 text-white' : 'text-gray-300 hover:bg-gray-800'}`}
                                >
                                    🎫 Booking History
                                </li>

                                <li
                                    onClick={() => setTab('settings')}
                                    className={`px-4 py-3 rounded-lg cursor-pointer transition font-medium ${tab === 'settings' ? 'bg-amber-500 text-white' : 'text-gray-300 hover:bg-gray-800'}`}
                                >
                                    ⚙️ Settings
                                </li>
                            </ul>
                        </div>

                        {/* Main Content */}
                        <div className="w-full min-w-0 md:w-3/4 p-4 sm:p-6 md:p-12">

                            {/* Profile Tab */}
                            <div id="profile-tab" className={tab === 'profile' ? 'block' : 'hidden'}>
                                <h2 className="text-2xl max-[425px]:text-xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-800">
                                    Update Profile
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-6">

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name='name'
                                            value={form.name}
                                            onChange={handleChange}
                                            className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            name='email'
                                            value={form.email}
                                            onChange={handleChange}
                                            className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                                            disabled
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-lg transition"
                                    >
                                        Save Changes
                                    </button>

                                </form>
                            </div>

                            {/* Booking History Tab */}
                            <div id="history-tab" className={tab === 'history' ? 'block' : 'hidden'}>

                                <h2 className="text-2xl max-[425px]:text-xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-800">
                                    Booking History
                                </h2>
                                {bookingDetail.length === 0 ? (
                                    <>
                                        <div className='bg-gray-50 flex flex-col justify-center items-center min-h-65 outline-2 outline-gray-300 rounded-2xl'>
                                            <p><LuCompass className='text-4xl md:text-6xl' /></p>
                                            <p className='text-slate-400 font-semibold mt-3'>We couldn't find booking history before book packages/hotels.</p>
                                        </div>
                                    </>
                                )
                                    :
                                    (

                                        <div className="space-y-4 max-h-96 overflow-y-auto pr-4">
                                            {bookingDetail.map((booking) => (
                                                <div key={booking.id} className="border-2 border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition hover:border-amber-300">

                                                    <div className="flex items-center justify-between flex-wrap gap-4">

                                                        <div className="flex-1 min-w-xs">
                                                            <span className={`${booking.bookingType === "package" ? "border border-green-500 text-green-500 bg-green-50" : booking.bookingType === 'hotel' ? 'border border-blue-500 bg-blue-50 text-blue-500' : ""} text-gray-500 text-sm font-bold rounded-2xl px-2 py-1 inline justify-center items-center`}>{booking.bookingType}</span>
                                                            <h4 className="block max-w-145 text-xl max-[425px]:text-lg md:text-2xl font-bold text-gray-800 mt-3 break-words">
                                                                {booking.packageId?.name || booking.hotelId?.name || 'N/A'}
                                                            </h4>

                                                            <div className=" text-gray-600 text-bold font-semibold mt-3 space-y-1">
                                                                <div className='flex items-center gap-1'>
                                                                    {/* <FaCalendarAlt className="h-4 w-4 mt-1.5" /> */}
                                                                    {booking.bookingType === 'hotel' ? (
                                                                        <div className="flex flex-col text-semibold">
                                                                            <span>📅 In: {booking.checkInDate ? new Date(booking.checkInDate).toLocaleDateString() : 'N/A'}</span>
                                                                            <span className='ml-6'>Out: {booking.checkOutDate ? new Date(booking.checkOutDate).toLocaleDateString() : 'N/A'}</span>
                                                                        </div>
                                                                    ) : (
                                                                        <span>📅 {booking.travelDate ? new Date(booking.travelDate).toLocaleDateString() : 'N/A'}</span>
                                                                    )}
                                                                </div>
                                                                <p>🏨Guests: {booking.guests}</p>
                                                                <p className="font-semibold text-amber-600">💰Price: {booking.totalPrice}</p>
                                                            </div>
                                                        </div>

                                                        <span className={`${booking.status === 'Pending' ? 'border border-blue-500 bg-blue-50 text-blue-500' : booking.status === 'Cancelled' ? 'border border-red-500 bg-red-50 text-red-500' : booking.status === 'Confirmed' ? 'border border-green-500 bg-green-50 text-green-500' : ''} px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap`}>
                                                            {booking.status === 'Confirmed' ? '✓ ' : '⏳'} {booking.status}
                                                        </span>

                                                    </div>


                                                </div>
                                            ))}
                                        </div>

                                    )}
                            </div>

                            {/* Settings Tab */}
                            <div id="settings-tab" className={tab === 'settings' ? 'block' : 'hidden'}>

                                <h2 className="text-2xl max-[425px]:text-xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-800">
                                    Settings
                                </h2>

                                <div className="space-y-4 max-h-96 overflow-y-auto pr-4">
                                    <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-amber-300 transition">
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-800">Email Notifications</h3>
                                                <p className="text-gray-600 text-sm mt-1">Get updates about your bookings</p>
                                            </div>
                                            <input type="checkbox" defaultChecked className="w-6 h-6 accent-amber-500 cursor-pointer" />
                                        </div>
                                    </div>

                                    <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-amber-300 transition">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-800">Two-Factor Authentication</h3>
                                                <p className="text-gray-600 text-sm mt-1">Secure your account with 2FA</p>
                                            </div>
                                            <input type="checkbox" className="w-6 h-6 accent-amber-500 cursor-pointer" />
                                        </div>
                                    </div>

                                    <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-amber-300 transition">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-800">Marketing Emails</h3>
                                                <p className="text-gray-600 text-sm mt-1">Special offers and promotions</p>
                                            </div>
                                            <input type="checkbox" defaultChecked className="w-6 h-6 accent-amber-500 cursor-pointer" />
                                        </div>
                                    </div>

                                    <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-lg transition mt-6">
                                        Save Settings
                                    </button>
                                </div>

                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </>
    )
}

export default Profile;
