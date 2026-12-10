import React from 'react'
import { IoReorderThree } from 'react-icons/io5'
import Sidebar from './Sidebar'
import Drawer from '@mui/material/Drawer';
import { IoIosNotificationsOutline } from 'react-icons/io';
import { Link } from 'react-router-dom'
import DP from '../assets/images/DP.jpeg'
import { useState, useRef, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { BsFillTriangleFill } from "react-icons/bs";
import { GoSidebarExpand } from "react-icons/go";
import { GoSidebarCollapse } from "react-icons/go";

function Navbar() {
    const { isopen, setIsopen, setIsprofile, isprofile, handelOpen, handleClick, drawerRef } = useData();
    //navbar state
    const [open, setOpen] = useState(false);

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    const DrawerList = (
        <div className='bg-white w-64'>
            <Sidebar onNavigate={toggleDrawer(false)} />
        </div>
    );

    const notification = [
        { title: "Home", link: '/addpackage' },
        { title: "About", link: '' },
        { title: "Notification", link: '' },
    ]


    return (
        <>
            <div className='flex justify-around pr-5 items-center'>
                <div className='h-15 p-3 w-full flex justify-start items-center gap-5'>

                    <p><IoReorderThree onClick={toggleDrawer(true)} className='block md:hidden text-3xl border-2 h-10 w-10 hover:outline-4 outline-blue-200 border-gray-300 rounded-lg' /></p>

                </div>
                <div ref={drawerRef} className='flex gap-5'>
                    <p onClick={handelOpen} className='flex items-center justify-center bg-white border border-gray-300 rounded-sm h-10 w-10 text-2xl'><IoIosNotificationsOutline /></p>
                    {isopen && (
                        <div className='border border-gray-300 bg-white rounded-md absolute top-18 right-18 '>
                            <BsFillTriangleFill className='relative -top-[15px] left-18 text-gray-100' />
                            {/* List */}
                            <div className='flex flex-col gap-2 px-3 py-5'>
                                {notification.map((data, i) => (
                                    <div key={i}>
                                        <Link onClick={() => setIsopen(false)} to={data.link} className='hover:text-red-500'>{data.title}</Link>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {/* profile icon */}
                    <p onClick={handleClick} className='flex items-center justify-center bg-white border border-gray-300 rounded-sm h-10 w-10 text-2xl'>
                        <img src={DP} alt="" className='w-5 object-cover' />
                    </p>

                    {isprofile && (
                        <>
                            <div className='border border-gray-300 bg-white rounded-md absolute top-18 right-3'>
                                <BsFillTriangleFill className='relative -top-[15px] left-43 text-gray-100' />
                                <div className='flex items-center gap-3 px-3 border-b border-gray-300 pb-3'>
                                    <img src={DP} alt="" className='w-10 object-cover rounded-full' />
                                    <div>
                                        <p>deep gajera</p>
                                        <p className='text-gray-400'>admin@gmail.com</p>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
            <div>
                <Drawer open={open} onClose={toggleDrawer(false)}>
                    {DrawerList}
                </Drawer>
            </div>
        </>
    )
}

export default Navbar