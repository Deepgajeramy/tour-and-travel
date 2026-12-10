import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

function Layout() {
    return (
        <div className='min-h-screen flex flex-col'>

            <div className='fixed left-0 md:left-64 right-0 h-15 bg-white/70 backdrop-blur-sm border-b border-dashed border-gray-300'>

                <Navbar />
            </div>

            <div className='flex pt-15'>

                <div className='hidden md:block fixed left-0 top-0 h-full bg-white border-e border-dashed border-gray-300 w-64'>
                    <Sidebar/>
                </div>

                <div className='md:flex-1 flex-1 ml-0 md:ml-64'>
                    <main className='min-h-screen p-4 sm:p-6 lg:p-10 bg-white'>
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    )
}

export default Layout