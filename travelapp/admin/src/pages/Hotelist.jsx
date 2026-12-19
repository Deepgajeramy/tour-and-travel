import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { API } from '../utils/api'
import { HiOutlineEye } from "react-icons/hi2";
import { TbEdit } from "react-icons/tb";
import { AiOutlineDelete } from "react-icons/ai";
import { useData } from '../context/DataContext';
import { IoCloseSharp } from "react-icons/io5";
import { useSnackbar } from 'notistack';
import EmptyStateCard from '../component/EmptyStateCard';
import { LuLoaderPinwheel } from "react-icons/lu";

function Hotelist() {
    const { showModel, handleClose, handleOpen } = useData();
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const { enqueueSnackbar } = useSnackbar();
    const [selectedHotel, setSelectedHotel] = useState(null);

    const [hotels, setHotels] = useState(null);
    const [search, setSearch] = useState("");

    const fechData = async () => {
        try {
            const res = await axios.get(`${API}/api/hotel/all`);
            setData(res.data.data);
        } catch (error) {
            enqueueSnackbar("Error Fetching Data", { variant: 'error' });
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fechData();

    }, []);

    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/hotel/search`, {
                params: {
                    search,
                },
            });

            const result = res.data.data || res.data;
            setHotels(result);
        } catch (error) {
            enqueueSnackbar('Error fatch hotel: ' + (error.response?.data?.message || error.message), { variant: 'error' });
        }
    };

    const displayData = hotels !== null ? hotels : data;

    if (loading) return 
        <LuLoaderPinwheel className="text-amber-500 text-[60px] animate-spin" />
    ;
    if (data.length === 0)
        return (
            <EmptyStateCard
                title="No hotels yet"
                message="No hotel listings are available. Add a new hotel to show up here."
                actionLabel="Add Hotel"
                actionLink="/addhotel"
            />
        );


    const handleDelete = async (id) => {
        if (window.confirm('Delete this product')) {
            try {
                await axios.delete(`${API}/api/hotel/${id}`)
                enqueueSnackbar('Hotel deleted successfully', { variant: 'success' });
                fechData();
            } catch (error) {
                enqueueSnackbar('Error deleting hotel: ' + (error.response?.data?.message || error.message), { variant: 'error' });
            }
        }
    }

    return (
        <>
            <div className='flex justify-between items-center'>
                <p className='font-bold text-2xl'>hotel List</p>
                <Link to={'/addhotel'} className='bg-black text-white p-2 font-bold hover:bg-black/80 rounded-lg' >+ Go to add hotel</Link>
            </div>
            <div className='mt-10'>
                <div className="rounded-2xl py-5 border border-gray-200">
                    <input
                        value={search}
                        onChange={(e) => {setSearch(e.target.value)}}
                        onKeyDown={(e) => {handleSearch()}}
                        type="search"
                        placeholder="Search..."
                        className="border border-gray-200 rounded-lg px-3 py-2 w-[calc(100%-2.5rem)] sm:w-80 outline-0 ml-5"
                    />
                    <div className='max-h-100 overflow-auto mt-5'>
                        <table className='admin-responsive-table'>
                            <thead>
                                <tr className='bg-gray-100 text-center'>
                                    <td className='p-2 text-gray-700 font-semibold'>image</td>
                                    <td className='p-2 text-gray-700 font-semibold '>Hotel Name</td>
                                    <td className='p-2 text-gray-700 font-semibold '>Price/day</td>
                                    <td className='p-2 text-gray-700 font-semibold '>state</td>
                                    <td className='p-2 text-gray-700 font-semibold '>Location</td>
                                    <td className='p-2 text-gray-700 font-semibold' colSpan={3}>Action</td>
                                </tr>
                            </thead>
                            <tbody>
                                {displayData.length > 0 ? (
                                    displayData.map((item) => (
                                        <tr key={item._id} className='text-center border-b border-dashed border-gray-300'>
                                            <td className='p-2' data-label="Image">
                                                <img
                                                    src={`${item.images[0]}`}
                                                    alt={item.name}
                                                    className="w-20 h-20 object-cover bg-center mx-auto rounded-2xl"
                                                />
                                            </td>
                                            <td className='p-2 max-w-30 truncate ' data-label="Hotel Name">{item.name}</td>
                                            <td className='p-2' data-label="Price/day">₹ {item.priceperday} </td>
                                            <td className='p-2' data-label="State">{item.state} </td>
                                            <td className='p-2 max-w-30 truncate' data-label="Location">{item.location}</td>
                                            <td className='flex justify-center items-center py-9 gap-3' data-label="Actions">
                                                <span onClick={() => { setSelectedHotel(item); handleOpen(); }}><HiOutlineEye className="text-blue-500 text-xl cursor-pointer" /></span>
                                                <span onClick={() => navigate(`/hoteledit/${item._id}`)}><TbEdit className="text-green-500 text-xl cursor-pointer" /></span>
                                                <span onClick={() => handleDelete(item._id)}><AiOutlineDelete className="text-red-500 text-xl cursor-pointer" /></span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="p-5">
                                            <EmptyStateCard
                                                title="No matching hotels"
                                                message="We couldn't find any hotels matching your search query. Try typing something else or clearing the search box."
                                            />
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {showModel && selectedHotel && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 transition-all duration-100 sm:p-6">
                        <div className="relative max-h-[calc(100vh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-2xl bg-gray-50 p-4 shadow-2xl sm:max-h-[calc(100vh-3rem)] sm:rounded-3xl sm:p-6">
                            <p onClick={() => { handleClose(); setSelectedHotel(null); }} className="absolute top-5 right-5 hover:text-red-500"><IoCloseSharp className="text-3xl" /></p>
                            <h1 className="mb-4 pr-10 text-start text-xl font-bold sm:text-2xl">Hotel Detail</h1>
                            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2 sm:gap-6">
                                <div>
                                    {selectedHotel.images?.length >= 1 && (
                                        <img
                                            src={`${selectedHotel.images[0]}`}
                                            alt={selectedHotel.name}
                                            className="h-56 w-full rounded-2xl bg-center object-cover sm:h-72"
                                        />
                                    )}
                                    <div className="mt-3 grid grid-cols-2 gap-3">
                                        {selectedHotel.images.slice(1).map((img, index) => (
                                            <img
                                                key={index}
                                                src={`${img}`}
                                                alt=""
                                                className="h-32 w-full cursor-pointer rounded-2xl object-cover transition hover:opacity-90 sm:h-40"
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Name</p>
                                        <p className="mt-1 break-words text-base font-semibold text-gray-900 sm:text-lg">{selectedHotel.name}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Description</p>
                                        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-800 sm:text-base">{selectedHotel.description}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Environment</p>
                                        <p className="mt-1 break-words font-semibold text-gray-900">near {selectedHotel.environment}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">State</p>
                                        <p className="mt-1 break-words font-semibold text-gray-900">{selectedHotel.state}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Location</p>
                                        <p className="mt-1 break-words font-semibold text-gray-900">{selectedHotel.location}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Price per day</p>
                                        <p className="mt-1 font-semibold text-gray-900">₹ {selectedHotel.priceperday}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Building no.</p>
                                        <p className="mt-1 font-semibold text-gray-900">{selectedHotel.building}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Additional note</p>
                                        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-800 sm:text-base">{selectedHotel.note}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default Hotelist