import React from 'react'
import { Link } from 'react-router-dom'
import natural from '../assets/images/natural.avif'
import result from '../assets/images/result.png'

export default function NoListings({
    title = 'No Items Found',
    description = "We couldn't find any results right now. Please check back later or try a different search.",
    primaryLink = '/',
    primaryLabel = 'Go to Home',
    secondaryLink = '/contact',
    secondaryLabel = 'Contact Us'
}) {
    return (
        <div className='w-full flex justify-center items-center py-20'>
            <div className='w-full text-center border border-gray-200 rounded-4xl p-4 sm:p-6 md:p-10 bg-gray-50'>
                <div className='flex justify-center items-center'>
                    <img src={result} alt="" className='w-24 sm:w-32 md:w-40'/>
                </div>
                <h2 className='text-2xl max-[425px]:text-xl md:text-3xl font-bold mb-2'>{title}</h2>
                <p className='text-gray-600 mb-6'>{description}</p>
                <div className='flex flex-col sm:flex-row justify-center gap-3 sm:gap-4'>
                    <Link to={primaryLink} className='px-4 py-2 bg-amber-500 text-white rounded'>{primaryLabel}</Link>
                    {secondaryLink && (
                        <Link to={secondaryLink} className='px-4 py-2 border border-gray-300 rounded'>
                            {secondaryLabel}
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}
