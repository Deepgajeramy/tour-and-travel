import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { HiOutlineEye } from "react-icons/hi2";
import { TbEdit } from "react-icons/tb";
import axios from 'axios';
import { API } from '../utils/api';
import { useData } from '../context/DataContext';
import { IoCloseSharp } from "react-icons/io5";
import { useSnackbar } from 'notistack';
import EmptyStateCard from '../component/EmptyStateCard';
import { LuLoaderPinwheel } from "react-icons/lu";

function InquiryList() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showModel, handleClose, handleOpen } = useData();
    const { enqueueSnackbar } = useSnackbar();
    const [selectedInquiry, setSelectedInquiry] = useState(null);

    const [inquiry, setInquiry] = useState(null);
    const [search, setSearch] = useState("");

    const statusColor = {
        New: "bg-blue-500",
        Replied: "bg-green-500",
        Archived: "bg-gray-500",
    };

    const fechData = async () => {
        try {
            const res = await axios.get(`${API}/api/inquiry/all`);
            setData(res.data.data);
        } catch (error) {
            enqueueSnackbar('Error fetching inquiries: ' + (error.response?.data?.message || error.message), { variant: 'error' });
        }
        finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fechData();
    }, []);

    //search func
    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/inquiry/search`, {
                params: {
                    search,
                },
            });

            const result = res.data.data || res.data;
            setInquiry(result);
        } catch (error) {
            enqueueSnackbar('Error fetch inquiry: ' + (error.response?.data?.message || error.message), { variant: 'error' });

        }
    };

    const displayData = inquiry !== null ? inquiry : data;

    if (loading) return 
        <LuLoaderPinwheel className="text-amber-500 text-[60px] animate-spin" />
;
    if (data.length === 0)
        return (
            <EmptyStateCard
                title="No inquiries yet"
                message="There are no customer inquiries to show. Once received, they will appear here."
            />
        );

    return (
        <>
            <p className='font-bold text-2xl'>Customer inquiry List</p>
            <div className='mt-10'>
                <div className="rounded-2xl py-5 border border-gray-200">
                    <input
                        value={search}
                        onChange={(e) => {setSearch(e.target.value);}}
                        onKeyDown={(e) => { handleSearch() }}
                        type="search"
                        placeholder="Search..."
                        className="border border-gray-200 rounded-lg p-2 w-[calc(100%-2.5rem)] sm:w-80 ml-5"
                    />
                    <div className='max-h-100 overflow-auto mt-5'>
                        <table className='admin-responsive-table'>
                            <thead>
                                <tr className='bg-gray-100 text-center'>
                                    <td className='p-2 text-gray-700 font-semibold'>Name</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Email</td>
                                    <td className='p-2 text-gray-700 font-semibold'>subject</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Status</td>
                                    <td className='p-2 text-gray-700 font-semibold' colSpan={2}>Action</td>
                                </tr>
                            </thead>
                            <tbody>
                                {displayData.length > 0 ? (
                                    displayData.map((item) => (
                                        <tr
                                            key={item._id}
                                            className="text-center border-b border-dashed border-gray-300"
                                        >
                                            <td className="p-3 max-w-40 truncate" data-label="Name">{item.name}</td>
                                            <td className="p-3 max-w-40 truncate" data-label="Email">{item.email}</td>
                                            <td className="p-3 max-w-40 truncate" data-label="Subject">{item.subject}</td>
                                            <td data-label="Status">
                                                <span className={`${statusColor[item.status]} rounded-2xl px-3 py-1 text-white`}>{item.status}</span>
                                            </td>
                                            <td className='flex justify-center items-center p-3 gap-3' data-label="Actions">
                                                <span><HiOutlineEye onClick={() => { setSelectedInquiry(item); handleOpen(); }} className="text-blue-500 text-xl cursor-pointer" /></span>
                                                <span onClick={() => navigate(`/inquiryedit/${item._id}`)}><TbEdit className="text-green-500 text-xl cursor-pointer" /></span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="p-5">
                                            <EmptyStateCard
                                                title="No matching inquiries"
                                                message="We couldn't find any inquiries matching your search query. Try typing something else or clearing the search box."
                                            />
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {showModel && selectedInquiry && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 transition-all duration-100 sm:p-6">
                        <div className="max-h-[calc(100vh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-2xl bg-gray-50 p-4 shadow-2xl sm:max-h-[calc(100vh-3rem)] sm:rounded-3xl sm:p-6">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <h1 className="text-start text-xl font-bold sm:text-2xl">Inquiry Details</h1>
                                <p onClick={() => { handleClose(); setSelectedInquiry(null); }} className="hover:text-red-700 cursor-pointer"><IoCloseSharp className="text-3xl" /></p>
                            </div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">Name</span>
                                    <span className="mt-1 block break-words font-semibold text-gray-900 sm:text-lg">{selectedInquiry.name}</span>
                                </div>
                                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">Email</span>
                                    <span className="mt-1 block break-words font-semibold text-gray-900">{selectedInquiry.email}</span>
                                </div>
                                <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">Subject</span>
                                    <span className="mt-1 block break-words font-semibold text-gray-900">{selectedInquiry.subject}</span>
                                </div>
                                <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">Message</span>
                                    <div className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-gray-50 p-3 text-sm leading-6 text-gray-800">
                                        {selectedInquiry.message}
                                    </div>
                                </div>
                                <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                    <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">Status</span>
                                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full text-white mt-1 ${selectedInquiry.status === "New" ? "bg-blue-500" :
                                        selectedInquiry.status === "Replied" ? "bg-green-500" : "bg-gray-500"
                                        }`}>
                                        {selectedInquiry.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div >
        </>
    )
}

export default InquiryList;