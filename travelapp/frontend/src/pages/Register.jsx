import React, { useState } from 'react'
import natural from '../assets/images/natural.avif'
import icon from '../assets/images/register.png'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../utils/AuthContext'
import { BiSolidHide } from "react-icons/bi";
import { BiSolidShow } from "react-icons/bi";
import { useSnackbar } from 'notistack';
import { MdOutlineEmail, MdOutlinePerson } from 'react-icons/md'
import { RiLockPasswordLine } from 'react-icons/ri'
import { BiArrowBack } from 'react-icons/bi'

function Register() {
    const { enqueueSnackbar } = useSnackbar();
    const { register, showPassword, setShowPassword } = useAuth();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        gender: "",
    })
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await register(form);
            if (result.success) {
                enqueueSnackbar("Register successfully!!", { variant: 'success' })
                navigate("/");
            } else {
                enqueueSnackbar(result.message, { variant: 'error' });
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div
                className='min-h-screen flex justify-center items-center bg-fixed bg-cover bg-center select-none relative overflow-hidden py-16'
                style={{ backgroundImage: `url(${natural})` }}
            >
                {/* Enhanced overlay gradient */}
                <div className='absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60'></div>


                {/* Main container */}
                <div className='relative z-10 w-full max-w-md px-4 sm:px-6 mt-16'>
                    
                    {/* Card with glass effect */}
                    <div className='bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-5 sm:p-8 border border-white/20'>

                        {/* Logo */}
                        <div className='flex justify-center mb-6'>
                            <div className='relative'>
                                <div className='absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-75'></div>
                                <img src={icon} alt="" className='relative w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover' />
                            </div>
                        </div>

                        {/* Header */}
                        <div className='text-center mb-8'>
                            <h1 className='text-2xl max-[425px]:text-xl md:text-3xl font-bold text-gray-900 mb-2'>Create Account</h1>
                            <p className='text-gray-600 text-sm'>Join us for amazing travel experiences</p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className='space-y-4'>
                            {/* Name input */}
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Full Name
                                </label>
                                <div className='relative group'>
                                    <input
                                        type="text"
                                        name='name'
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        placeholder='John Doe'
                                        className='w-full px-4 py-3 pl-12 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:bg-white focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400'
                                    />
                                    <MdOutlinePerson className='absolute left-4 top-3.5 text-gray-400 group-focus-within:text-purple-500 transition-colors text-xl' />
                                </div>
                            </div>

                            {/* Email input */}
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Email Address
                                </label>
                                <div className='relative group'>
                                    <input
                                        type="email"
                                        name='email'
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder='your@email.com'
                                        className='w-full px-4 py-3 pl-12 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:bg-white focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400'
                                    />
                                    <MdOutlineEmail className='absolute left-4 top-3.5 text-gray-400 group-focus-within:text-purple-500 transition-colors text-xl' />
                                </div>
                            </div>

                            {/* Password input */}
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Password
                                </label>
                                <div className='relative group'>
                                    <input
                                        type={showPassword ? "password" : "text"}
                                        name='password'
                                        value={form.password}
                                        onChange={handleChange}
                                        required
                                        placeholder='••••••••'
                                        className='w-full px-4 py-3 pl-12 pr-12 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:bg-white focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400'
                                    />
                                    <RiLockPasswordLine className='absolute left-4 top-3.5 text-gray-400 group-focus-within:text-purple-500 transition-colors text-xl' />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className='absolute right-4 top-3.5 text-gray-400 hover:text-purple-500 transition-colors text-xl'
                                    >
                                        {showPassword ? <BiSolidShow /> :  <BiSolidHide />}
                                    </button>
                                </div>
                            </div>

                            {/* Gender select */}
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Gender
                                </label>
                                <select
                                    name='gender'
                                    value={form.gender}
                                    onChange={handleChange}
                                    required
                                    className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:bg-white focus:outline-none transition-all duration-300 text-gray-900'
                                >
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            {/* Submit button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className='w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-70 disabled:cursor-not-allowed py-3 rounded-lg text-white font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mt-6'
                            >
                                {isLoading ? (
                                    <div className='flex items-center justify-center gap-2'>
                                        <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
                                        Creating Account...
                                    </div>
                                ) : (
                                    'Create Account'
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className='flex items-center gap-4 my-6'>
                            <div className='flex-1 h-px bg-gray-200'></div>
                            <span className='text-xs text-gray-500 font-medium'>EXISTING USER</span>
                            <div className='flex-1 h-px bg-gray-200'></div>
                        </div>

                        {/* Login link */}
                        <div className='text-center'>
                            <p className='text-gray-600 text-sm'>
                                Already have an account?{' '}
                                <Link to={'/login'} className='text-purple-600 hover:text-purple-700 font-bold hover:underline transition-colors'>
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Footer text */}
                    <p className='text-center text-white/70 text-xs mt-8'>
                        © 2024 Travel Agency. All rights reserved.
                    </p>
                </div>
            </div>
        </>
    )
}

export default Register