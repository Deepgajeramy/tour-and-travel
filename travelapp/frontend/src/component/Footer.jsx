import React from 'react'
import background from '../assets/images/background.png'
import { IoLocation } from 'react-icons/io5'
import { FaFacebook, FaInstagram, FaPhoneAlt, FaYoutube } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='w-full border-t flex justify-center items-center border-t-gray-300 bg-cover bg-no-repeat py-10 select-none' style={{ backgroundImage: `url(${background})`, backgroundPosition: 'center bottom -40px' }}>
      <div className='w-10/12'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          <div>
            <p className='text-xl md:text-2xl font-bold'>About Us</p>
            <p className='mt-2 '>At Pecific, we believe every journey tells a story. With over a decade of experience in the travel industry, we've crafted unforgettable experiences for thousands of travelers worldwide.</p>
            <div className='flex gap-3 mt-3'>
              <p className='bg-amber-500 w-10 h-10 rounded-full flex justify-center items-center'><FaInstagram className='text-white' /></p>
              <p className='bg-amber-500 w-10 h-10 rounded-full flex justify-center items-center'><FaFacebook className='text-white' /></p>
              <p className='bg-amber-500 w-10 h-10 rounded-full flex justify-center items-center'><FaYoutube className='text-white' /></p>
            </div>
          </div>
          <div>
            <p className='text-xl md:text-2xl font-bold'>Information</p>
            <div className='mt-2'><Link to={'/privacyandpolicy'} className='hover:text-red-500'>privacy And Policy</Link></div>
            <div className='mt-2'><Link to={'/refundpolicy'} className='hover:text-red-500'>Refund policy</Link></div>
            <div className='mt-2'>
              <Link to={'/contact'} className='hover:text-red-500'>Call Us</Link>
            </div>
          </div>
          <div>
            <p className='text-xl md:text-2xl font-bold'>Quick Link</p>
            <div className='mt-2'><Link to={'/destination'} className='hover:text-red-500'>Destination</Link></div>
            <div className='mt-2'><Link to={'/hotel'} className='hover:text-red-500'>Hotel And Restaurants</Link></div>
            <div className='mt-2'><Link to={'/blog'} className='hover:text-red-500'>Blog</Link></div>
            <div className='mt-2'><Link to={'/contact'} className='hover:text-red-500'>Contact</Link></div>
          </div>
          <div>
            <p className='text-xl md:text-2xl font-bold'>Have A Questions?</p>
            <span className='flex items-start gap-2 mt-2'><IoLocation className='mt-1 text-xl text-amber-500 shrink-0' /><p className='break-words'>Vidhyapidh street, Sola, Ahmedabad, INDIA</p></span>
            <span className='flex items-center gap-2 mt-2'><FaPhoneAlt className='text-amber-500 text-xl shrink-0' /> <p>+91 8347554791</p></span>
            <span className='flex items-center gap-2 mt-2'><MdEmail className='text-amber-500 text-xl shrink-0' /><p className='break-all'>deepgajera448@gmail.com</p></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer