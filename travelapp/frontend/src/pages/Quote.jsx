import React from 'react'
import river from '../assets/images/river.jpg'
import { Link } from 'react-router-dom';

function Quote() {
    return (
        <div className='mt-20 select-none'>
            <div className='relative h-70 bg-cover bg-center' style={{ backgroundImage: `url(${river})` }}>
                <div className='absolute bg-black/50 top-0 left-1/2 -translate-x-1/2 h-70 w-12/12'></div>
                <div className='absolute text-center flex flex-col justify-center items-center h-full w-full'>
                    <p className='font-bold text-white text-2xl max-[425px]:text-xl md:text-3xl px-4'>We Are Pacific A Travel Agency</p>
                    <p className='text-white text-base md:text-xl mt-1 px-5 text-center'>We can manage your dream building A small river named Duden flows by their place</p>
                    <Link to={'/contact'} className='bg-amber-500 hover:bg-amber-600 text-white rounded-sm px-4 py-2 mt-5'>Ask For A Quote</Link>
                </div>
            </div>
        </div>
    )
}

export default Quote;