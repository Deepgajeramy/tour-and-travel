import React, { useEffect, useState } from "react";
import axios from "axios";
import { API } from '../utils/api'
import { HiOutlineEye } from "react-icons/hi2";
import { TbEdit } from "react-icons/tb";
import { AiOutlineDelete } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";
import { IoCloseSharp } from "react-icons/io5";
import { useSnackbar } from 'notistack';
import EmptyStateCard from '../component/EmptyStateCard';
import { LuLoaderPinwheel } from "react-icons/lu";


function Packagelist() {
    const { showModel, handleClose, handleOpen } = useData();
    const [loading, setLoading] = useState(true);
    const [previewImage, setPreviewImage] = useState(null);
    const [data, setData] = useState([]);
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [packages, setPackages] = useState(null);
    const [search, setSearch] = useState("");

    const fetchData = async () => {
        try {
            const res = await axios.get(`${API}/api/package/all`);
            setData(res.data.data);
        } catch (err) {
            enqueueSnackbar("Error Fetching package", { variant: 'error' });
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/package/search`, {
                params: {
                    search,
                },
            });

            const result = res.data.data || res.data;
            setPackages(result);
        } catch (error) {
            enqueueSnackbar('Error fetch package: ' + (error.response?.data?.message || error.message), { variant: 'error' });
        }
    };

    const displayData = packages !== null ? packages : data;

    if (loading) return 
        <LuLoaderPinwheel className="text-amber-500 text-[60px] animate-spin" />
;
    if (data.length === 0)
        return (
            <EmptyStateCard
                title="No packages yet"
                message="There are no travel packages available. Add one to display it in the package list."
                actionLabel="Add Package"
                actionLink="/addpackage"
            />
        );

    const handleDelete = async (id) => {
        if (window.confirm('Delete this product?')) {
            try {
                await axios.delete(`${API}/api/package/${id}`);
                enqueueSnackbar('Package deleted successfully', { variant: 'success' });
                fetchData();
            } catch (error) {
                enqueueSnackbar('Error deleting package: ' + (error.response?.data?.message || error.message), { variant: 'error' });
            }
        }
    }

    return (
        <>
            <div className="flex justify-between items-center">
                <p className="font-bold text-2xl">Package List</p>
                <Link
                    to={"/addpackage"}
                    className="bg-black text-white hover:bg-black/80 p-2 rounded-lg font-bold"
                >
                    + Go to add Package
                </Link>
            </div>
            <div className="mt-10">
                <div className="rounded-2xl py-5 border border-gray-300">
                    <input
                        value={search}
                        onChange={(e) => {setSearch(e.target.value)}}
                        onKeyDown={(e) => {handleSearch()}}
                        type="search"
                        placeholder="Search..."
                        className="border border-gray-200 rounded-lg px-3 py-2 w-[calc(100%-2.5rem)] sm:w-80 ml-5"
                    />
                    <div className="max-h-100 overflow-auto mt-5">
                        <table className="admin-responsive-table">
                            <thead>
                                <tr className="bg-gray-100 text-center">
                                    <td className="p-2 text-gray-700 font-semibold ">Image</td>
                                    <td className="p-2 text-gray-700 font-semibold ">Package Name</td>
                                    <td className="p-2 text-gray-700 font-semibold ">Start date</td>
                                    <td className="p-2 text-gray-700 font-semibold ">Total day</td>
                                    <td className="p-2 text-gray-700 font-semibold ">Price/person</td>
                                    <td className="p-2 text-gray-700 font-semibold " colSpan={3}>Action</td>
                                </tr>
                            </thead>
                            <tbody>
                                {displayData.length > 0 ? (
                                    displayData.map((item) => (
                                        <tr
                                            key={item._id}
                                            className="text-center border-b border-dashed border-gray-300"
                                        >
                                            <td className="p-2" data-label="Image">
                                                <img
                                                    src={item.images[0]}
                                                    alt={item.name}
                                                    className="w-20 h-20 object-cover bg-center mx-auto rounded-2xl"
                                                />
                                                {/* </Link> */}
                                            </td>
                                            <td className="p-2 max-w-15 truncate" data-label="Package Name">{item.name}</td>
                                            <td className="p-2" data-label="Start Date">{item.startdate}</td>
                                            <td className="p-2" data-label="Total Days">{item.totaldays}</td>
                                            <td className="p-2" data-label="Price/person">₹ {item.priceperperson}</td>
                                            <td className="flex justify-center py-9 gap-3" data-label="Actions">
                                                <span><HiOutlineEye onClick={() => { setSelectedPackage(item); handleOpen(); }} className="text-blue-500 text-xl cursor-pointer" /></span>
                                                <span onClick={() => navigate(`/packageedit/${item._id}`)}><TbEdit className="text-green-500 text-xl cursor-pointer" /></span>
                                                <span onClick={() => handleDelete(item._id)}><AiOutlineDelete className="text-red-500 text-xl cursor-pointer" /></span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="p-5">
                                            <EmptyStateCard
                                                title="No matching packages"
                                                message="We couldn't find any travel packages matching your search query. Try typing something else or clearing the search box."
                                            />
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {showModel && selectedPackage && (

                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 transition-all duration-100 sm:p-6">
                        <div className="max-h-[calc(100vh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-2xl bg-gray-50 p-4 shadow-2xl sm:max-h-[calc(100vh-3rem)] sm:rounded-3xl sm:p-6">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <h1 className="text-start text-xl font-bold sm:text-2xl">Package Detail</h1>
                                <p onClick={() => { handleClose(); setSelectedPackage(null); }} className=" hover:text-red-700"><IoCloseSharp className="text-3xl" /></p>
                            </div>
                            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2 sm:gap-6">
                                <div>
                                    {selectedPackage.images?.length >= 1 && (
                                        <img
                                            src={`${selectedPackage.images[0]}`}
                                            alt={selectedPackage.name}
                                            className="h-56 w-full rounded-2xl bg-center object-cover sm:h-72"
                                            onClick={() => setPreviewImage(selectedPackage.images[0])}
                                        />
                                    )
                                    }
                                    <div className="mt-3 grid grid-cols-2 gap-3">
                                        {selectedPackage.images.slice(1).map((img, index) => (
                                            <img
                                                key={index}
                                                src={`${img}`}
                                                alt=""
                                                className="h-32 w-full cursor-pointer rounded-2xl object-cover transition hover:opacity-90 sm:h-40"
                                                onClick={() => setPreviewImage(img)}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Name</p>
                                        <p className="mt-1 break-words text-base font-semibold text-gray-900 sm:text-lg">{selectedPackage.name}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Location</p>
                                        <p className="mt-1 break-words font-semibold text-gray-900">{selectedPackage.location}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Environment</p>
                                        <p className="mt-1 break-words font-semibold text-gray-900">near {selectedPackage.environment}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Description</p>
                                        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-800 sm:text-base">{selectedPackage.description}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Start date</p>
                                        <p className="mt-1 font-semibold text-gray-900">{selectedPackage.startdate}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">End date</p>
                                        <p className="mt-1 font-semibold text-gray-900">{selectedPackage.enddate}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Total days</p>
                                        <p className="mt-1 font-semibold text-gray-900">{selectedPackage.totaldays}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Total nights</p>
                                        <p className="mt-1 font-semibold text-gray-900">{selectedPackage.totalnight}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Price per person</p>
                                        <p className="mt-1 font-semibold text-gray-900">₹ {selectedPackage.priceperperson}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Price per day</p>
                                        <p className="mt-1 font-semibold text-gray-900">₹ {selectedPackage.priceperday}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Maximum group size</p>
                                        <p className="mt-1 font-semibold text-gray-900">{selectedPackage.maxGroupSize}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Packagelist;

