import React from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineEye } from "react-icons/hi2";
import { TbEdit } from "react-icons/tb";
import { AiOutlineDelete } from "react-icons/ai";
import { useState } from 'react';
import { API } from '../utils/api';
import axios from 'axios'
import { useEffect } from 'react';
import { useSnackbar } from 'notistack';
import EmptyStateCard from '../component/EmptyStateCard';
import { LuLoaderPinwheel } from "react-icons/lu";


function Userlist() {
    const [userDetail, setUserDetail] = useState([]);
    const [loading, setLoading] = useState(true);
    const { enqueueSnackbar } = useSnackbar();

    //search handle state
    const [user, setUser] = useState(null);
    const [search, setSearch] = useState("");

    const fetchUser = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            if (!token) {
                enqueueSnackbar('Please login to view users', { variant: 'warning' });
                setLoading(false);
                return;
            }
            const userAuth = { headers: { Authorization: `Bearer ${token}` } };
            const resUser = await axios.get(`${API}/api/user/all`, userAuth);
            setUserDetail(resUser.data.data);
        } catch (error) {
            enqueueSnackbar('Error create user: ' + (error.response?.data?.message || error.message), { variant: 'error' });
        
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUser();
    }, []);

    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/user/search`, {
                params: {
                    search,
                },
            });

            const result = res.data.data || res.data;
            setUser(result);
        } catch (error) {
            enqueueSnackbar('Error fetch user: ' + (error.response?.data?.message || error.message), { variant: 'error' });
        }
    };

    const displayData = user !== null ? user : userDetail;

    if (loading) return 
        <LuLoaderPinwheel className="text-amber-500 text-[60px] animate-spin" />
;
    if (userDetail.length === 0)
        return (
            <EmptyStateCard
                title="No users yet"
                message="There are no users to display. Once users register, they will appear in this list."
            />
        );

    return (
        <>
            <div className='flex justify-between items-center'>
                <p className='font-bold text-2xl'>User List</p>
                <Link to={'/adduser'} className='bg-black text-white p-2 font-bold hover:bg-black/80 rounded-lg'>+ Go to add user</Link>
            </div>
            <div className='mt-10'>
                <div className="rounded-2xl py-5 border border-gray-200">
                    <input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value)}}
                        onKeyDown={(e) => { handleSearch() }}
                        type="search"
                        placeholder="Search..."
                        className="border border-gray-200 rounded-lg px-3 py-2 w-[calc(100%-2.5rem)] sm:w-80 outline-0 hover:outline-4 outline-green-400/20 ml-5"
                    />
                    <div className='max-h-100 overflow-auto mt-5'>
                        <table className='admin-responsive-table'>
                            <thead>
                                <tr className='bg-gray-100 text-center'>
                                    <td className='p-2 text-gray-700 font-semibold'>User id</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Full Name</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Email</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Gender</td>
                                    <td className='p-2 text-gray-700 font-semibold'>Role</td>
                                </tr>
                            </thead>
                            <tbody>
                                {displayData.length > 0 ? (
                                    displayData.map((user) => (
                                        <tr key={user._id} className='text-center border-b border-dashed border-gray-300'>
                                            <td className='p-3' data-label="User ID">{user._id}</td>
                                            <td className='p-3 max-w-100' data-label="Full Name">{user.name}</td>
                                            <td className='p-3' data-label="Email">
                                                <span className='block max-w-100'>{user.email}</span>
                                            </td>
                                            <td className='p-3' data-label="Gender">{user.gender || '-'}</td>
                                            <td className='p-3' data-label="Role">{user.role}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="p-5">
                                            <EmptyStateCard
                                                title="No matching users"
                                                message="We couldn't find any users matching your search query. Try typing something else or clearing the search box."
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

export default Userlist