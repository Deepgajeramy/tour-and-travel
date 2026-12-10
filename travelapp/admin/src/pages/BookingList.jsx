import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { API } from '../utils/api'
import { HiOutlineEye } from "react-icons/hi2";
import { TbEdit } from "react-icons/tb";
import { AiOutlineDelete } from "react-icons/ai";
import { useData } from '../context/DataContext';
import { IoCloseSharp } from "react-icons/io5";
import { IoMdCheckmark } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";
import { FaCalendar, FaCalendarAlt } from 'react-icons/fa';
import { useSnackbar } from 'notistack';
import EmptyStateCard from '../component/EmptyStateCard';

function BookingList() {
    const { showModel, handleClose, handleOpen } = useData();
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("Panding");
    const { enqueueSnackbar } = useSnackbar();

    //search handle state
    const [booking, setBooking] = useState(null);
    const [search, setSearch] = useState("");


    const fechData = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const authHeader = { headers: { Authorization: `Bearer ${token}` } };
            const res = await axios.get(`${API}/api/booking/all`, authHeader);
            setData(res.data.data);
        } catch (error) {
            console.error('Booking fetch error:', error.response?.data || error.message);
            enqueueSnackbar(error.response?.data?.message || "Error Fetching Data", { variant: 'error' });
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fechData();

    }, []);

    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/booking/search`, {
                params: {
                    search,
                },
            });

            const result = res.data.data || res.data;
            setBooking(result);
        } catch (err) {
            console.log(err);
        }
    };

    const handleStatus = async (id, status) => {

        try {
            const token = localStorage.getItem('adminToken');

            const resStatus = await axios.put(`${API}/api/booking/${id}/status`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )
            setData((prev) =>
                prev.map((item) =>
                    item._id === id
                        ? { ...item, status }
                        : item
                )
            );
            enqueueSnackbar(`Booking status updated to ${status}`, { variant: 'success' });

        } catch (error) {
            console.error("failed to update status!!", error?.response?.data?.message);
            enqueueSnackbar('Failed to update status: ' + (error.response?.data?.message || error.message), { variant: 'error' });
        }
    }

    const displayData = booking !== null ? booking : data;


    if (loading) return <p className="text-center mt-10">Loading...</p>;
    if (data.length === 0)
        return (
            <EmptyStateCard
                title="No bookings yet"
                message="There are no booking records to display. Create one from the booking dashboard or refresh to try again."
            />
        );

    return (
        <>
            <div className='flex justify-between items-center'>
                <p className='font-bold text-2xl'>Booking List</p>
            </div>
            <div className='mt-10'>
                <div className="rounded-2xl py-5 border border-gray-200">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => handleSearch()}
                        type="search"
                        placeholder="Search..."
                        className="border border-gray-200 rounded-lg px-3 py-2 w-[calc(100%-2.5rem)] sm:w-80 outline-0 ml-5"
                    />
                    <div className='max-h-100 overflow-auto mt-5'>
                        <table className='admin-responsive-table'>
                            <thead>
                                <tr className='bg-gray-100 text-center'>
                                    <td className='p-2 text-gray-700 font-semibold'>Client Detail</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Reservation Product</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Date & Guests</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Total Cost</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Status</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Status Action</td>
                                </tr>
                            </thead>
                            <tbody>
                                {displayData.length > 0 ? (
                                    displayData.map((item) => (
                                    
                                        <tr key={item._id} className='text-center border-b border-dashed border-gray-300'>
                                            <td className='p-3 max-w-30 truncate font-bol font-semibold' data-label="Client Detail">
                                                <span className='block text-black font-semibold'>{item.fullName}</span>
                                                <span className='block text-gray-400 text-sm'>{item.email}</span>
                                                <span className='block text-gray-400 text-sm'>{item.phone}</span>
                                            </td>
                                            <td className='p-3 max-w-30 truncate font-bold' data-label="Reservation Product">
                                                <span className='text-red-500 font-semibold text-sm'>{item.bookingType}</span>
                                                <span className='block max-w-60'>{item.packageId?.name || item.hotelId?.name || 'N/A'}</span>
                                            </td>
                                            <td className="p-4 space-y-0.5 text-xs text-slate-500 text-left" data-label="Date & Guests">
                                                <div className="flex space-x-1.5 font-medium justify-center">
                                                    <FaCalendarAlt className="h-4 w-4 text-brand-coral shrink-0 mt-0.5" />
                                                    {item.bookingType === 'hotel' ? (
                                                        <div className="flex flex-col">
                                                            <span>In: {item.checkInDate ? new Date(item.checkInDate).toLocaleDateString() : 'N/A'}</span>
                                                            <span>Out: {item.checkOutDate ? new Date(item.checkOutDate).toLocaleDateString() : 'N/A'}</span>
                                                        </div>
                                                    ) : (
                                                        <span>Date: {item.travelDate ? new Date(item.travelDate).toLocaleDateString() : 'N/A'}</span>
                                                    )}
                                                </div>
                                                <span className="block font-extrabold text-[10px] text-slate-400 mt-3 pl-5 md:pl-15 max-w-40 uppercase tracking-wider">Guests: {item.guests}</span>
                                            </td>
                                            <td className='p-4 font-bold' data-label="Total Cost">₹ {item.totalPrice}</td>
                                            <td data-label="Status">
                                                <span className={`${item.status === 'Pending' ? "border border-amber-500 text-amber-500 bg-amber-50" : item.status === 'Confirmed' ? "border border-green-500 text-green-500 bg-green-50" : item.status === 'Cancelled' ? "border border-red-500 text-red-500 bg-red-50" : ""} rounded-2xl px-2 py-1`}>{item.status}</span>
                                            </td>
                                            <td data-label="Status Action">
                                                <select value={item.status} onChange={(e) => handleStatus(item._id, e.target.value)} className='p-4 hover:!outline-0'>
                                                    <option value='Pending'>Pending</option>
                                                    <option value='Confirmed'>Confirmed</option>
                                                    <option value='Cancelled'>Cancelled</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className='p-5'>
                                            <EmptyStateCard
                                                title="No matching bookings"
                                                message="We couldn't find any booking records matching your search query. Try typing something else or clearing the search box."
                                            />
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BookingList;