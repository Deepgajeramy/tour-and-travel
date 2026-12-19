import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { HiOutlineEye } from "react-icons/hi2";
import { TbEdit, TbLabelOff } from "react-icons/tb";
import { AiOutlineDelete } from "react-icons/ai";
import axios from 'axios';
import { API } from '../utils/api';
import { useData } from '../context/DataContext';
import { IoCloseSharp } from "react-icons/io5";
import { useSnackbar } from 'notistack';
import EmptyStateCard from '../component/EmptyStateCard';
import { LuLoaderPinwheel } from "react-icons/lu";

function Bloglist() {
    const { showModel, handleClose, handleOpen } = useData();
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const { enqueueSnackbar } = useSnackbar();
    const [selectedBlog, setSelectedBlog] = useState(null);
    const [blog, setBlog] = useState(null);
    const [search, setSearch] = useState("");

    const fechData = async () => {
        try {
            const res = await axios.get(`${API}/api/blog/all`);
            setData(res.data.data);
        } catch (error) {
            enqueueSnackbar('Error fetching blogs: ' + (error.response?.data?.message || error.message), { variant: 'error' });
        }
        finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fechData();
    }, []);

    //search hsndle func
    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/blog/search`, {
                params: {
                    search,
                },
            });

            const result = res.data.data || res.data;
            setBlog(result);
        } catch (error) {
            enqueueSnackbar('Error fatch blog: ' + (error.response?.data?.message || error.message), { variant: 'error' });

        }
    };

    const displayData = blog !== null ? blog : data;

    if (loading) return 
        <LuLoaderPinwheel className="text-amber-500 text-[60px] animate-spin" />
;
    if (data.length === 0)
        return (
            <EmptyStateCard
                title="No blogs yet"
                message="No blog entries were found. Add a new blog to populate this list."
                actionLabel="Add Blog"
                actionLink="/addblog"
            />
        );

    const handleDelete = async (id) => {
        if (window.confirm('Delete this product?')) {
            try {
                await axios.delete(`${API}/api/blog/${id}`)
                enqueueSnackbar('Blog deleted successfully', { variant: 'success' });
                fechData();
            } catch (error) {
                enqueueSnackbar('Error deleting blog: ' + (error.response?.data?.message || error.message), { variant: 'error' });
            }
        }
    }


    return (
        <>
            <div className='flex justify-between items-center'>
                <p className='font-bold text-2xl'>Blog List</p>
                <Link to={'/addblog'} className='bg-black text-white p-2 font-bold hover:bg-black/80 rounded-lg'>+ Go to add blog</Link>
            </div>
            <div className='mt-10'>
                <div className="rounded-2xl py-5 border border-gray-200">
                    <input
                        value={search}
                        onChange={(e) => {setSearch(e.target.value)}}
                        onKeyDown={(e) => { handleSearch() }}
                        type="search"
                        placeholder="Search..."
                        className="border border-gray-200 rounded-lg p-2 w-[calc(100%-2.5rem)] sm:w-80 ml-5"
                    />
                    <div className='max-h-100 overflow-auto mt-5'>
                        <table className='admin-responsive-table mt-5'>
                            <thead>
                                <tr className='bg-gray-100 text-center'>
                                    <td className='p-2 text-gray-700 font-semibold'>Image</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Blog Name</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Create Date</td>
                                    <td className='p-2 text-gray-700 font-semibold' colSpan={3}>Action</td>
                                </tr>
                            </thead>
                            <tbody>
                                {displayData.length > 0 ? (
                                    displayData.map((item) => (
                                        <tr key={item._id}
                                            className="text-center border-b border-dashed border-gray-300"
                                        >
                                            <td className='p-2' data-label="Image">
                                                <img src={`${item.images[0]}`} alt={item.name}
                                                    className="w-20 h-20 object-cover mx-auto rounded-2xl" />
                                            </td>
                                            <td className='p-2 truncate max-w-40' data-label="Blog Name">{item.name}</td>
                                            <td className='p-2' data-label="Create Date">{item.date}</td>
                                            <td className='flex justify-center py-9 gap-3' data-label="Actions">
                                                <span><HiOutlineEye onClick={() => { setSelectedBlog(item); handleOpen(); }} className="text-blue-500 text-xl cursor-pointer" /></span>
                                                <span onClick={() => navigate(`/blogedit/${item._id}`)} className="cursor-pointer"><TbEdit className="text-green-500 text-xl" /></span>
                                                <span onClick={() => handleDelete(item._id)} className="cursor-pointer"><AiOutlineDelete className="text-red-500 text-xl" /></span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="p-5">
                                            <EmptyStateCard
                                                title="No matching blogs"
                                                message="We couldn't find any blogs matching your search query. Try typing something else or clearing the search box."
                                            />
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {showModel && selectedBlog && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 transition-all duration-100 sm:p-6">
                        <div className="relative max-h-[calc(100vh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-2xl bg-gray-50 p-4 shadow-2xl sm:max-h-[calc(100vh-3rem)] sm:rounded-3xl sm:p-6">
                            <p onClick={() => { handleClose(); setSelectedBlog(null); }} className="absolute top-5 right-5 hover:text-red-500"><IoCloseSharp className="text-3xl" /></p>
                            <h1 className="mb-4 pr-10 text-start text-xl font-bold sm:text-2xl">Blog Detail</h1>
                            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2 sm:gap-6">
                                <div>
                                    {selectedBlog.images?.length >= 1 && (
                                        <img
                                            src={`${selectedBlog.images[0]}`}
                                            alt={selectedBlog.name}
                                            className="h-56 w-full rounded-2xl bg-center object-cover sm:h-72"
                                        />
                                    )}
                                    <div className="mt-3 grid grid-cols-2 gap-3">
                                        {selectedBlog.images.slice(1).map((img, index) => (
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
                                        <p className="mt-1 break-words text-base font-semibold text-gray-900 sm:text-lg">{selectedBlog.name}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Description</p>
                                        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-800 sm:text-base">{selectedBlog.description}</p>
                                    </div>
                                    <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-2">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Create date</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-900 sm:text-base">{selectedBlog.date}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div >
        </>
    )
}

export default Bloglist