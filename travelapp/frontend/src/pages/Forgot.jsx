import React, { useState } from 'react'
import natural from '../assets/images/natural.avif'
import { MdOutlineMail } from 'react-icons/md'
import { BiArrowBack } from 'react-icons/bi'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {API} from '../utils/api'

function Forgot() {
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        try {
            const res = axios.post(`${API}/api/user/forgot-password` , { email })
            setMessage('Reset link sent to your email!')
            setTimeout(() => {
                setMessage('')
            }, 3000)
        } catch (error) {
            setMessage('Error sending reset link')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <div 
                className='min-h-screen flex justify-center items-center bg-fixed bg-cover bg-center py-16 select-none relative overflow-hidden' 
                style={{ backgroundImage: `url(${natural})` }}
            >
                {/* Enhanced overlay gradient */}
                <div className='absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60'></div>
                
                {/* Main container */}
                <div className='relative z-10 w-full max-w-md px-4 sm:px-6'>
                    {/* Back button */}
                    <button
                        onClick={() => navigate(-1)}
                        className='flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8 group'
                    >
                        <BiArrowBack className='text-xl group-hover:-translate-x-1 transition-transform' />
                        <span className='text-sm font-medium'>Back</span>
                    </button>

                    {/* Card with glass effect */}
                    <div className='bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-5 sm:p-8 border border-white/20'>
                        
                        {/* Header */}
                        <div className='text-center mb-8'>
                            <div className='flex justify-center mb-4'>
                                <div className='bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-full'>
                                    <MdOutlineMail className='text-3xl md:text-4xl text-white' />
                                </div>
                            </div>
                            <h1 className='text-2xl max-[425px]:text-xl md:text-3xl font-bold text-gray-900 mb-2'>Forgot Password?</h1>
                            <p className='text-gray-600 text-sm'>
                                No worries! Enter your email and we'll send you reset instructions.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className='space-y-6'>
                            {/* Email input */}
                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-3'>
                                    Email Address
                                </label>
                                <div className='relative group'>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder='your@email.com'
                                        required
                                        className='w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-300 text-gray-900 placeholder-gray-400'
                                    />
                                    <MdOutlineMail className='absolute right-4 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors text-xl' />
                                </div>
                            </div>

                            {/* Message alert */}
                            {message && (
                                <div className={`p-3 rounded-lg text-sm font-medium text-center ${
                                    message.includes('Error') 
                                        ? 'bg-red-100 text-red-700' 
                                        : 'bg-green-100 text-green-700'
                                }`}>
                                    {message}
                                </div>
                            )}

                            {/* Submit button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className='w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-70 disabled:cursor-not-allowed py-3 rounded-lg text-white font-bold text-base md:text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                            >
                                {isLoading ? (
                                    <div className='flex items-center justify-center gap-2'>
                                        <div className='w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
                                        Sending...
                                    </div>
                                ) : (
                                    'Send Reset Link'
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className='flex items-center gap-4 my-6'>
                            <div className='flex-1 h-px bg-gray-200'></div>
                            <span className='text-xs text-gray-500 font-medium'>OR</span>
                            <div className='flex-1 h-px bg-gray-200'></div>
                        </div>

                        {/* Links */}
                        <div className='text-center space-y-2'>
                            <p className='text-gray-600 text-sm'>
                                Remember your password?{' '}
                                <button
                                    onClick={() => navigate('/login')}
                                    className='text-blue-600 hover:text-blue-700 font-bold hover:underline transition-colors'
                                >
                                    Login here
                                </button>
                            </p>
                            <p className='text-gray-600 text-sm'>
                                Don't have an account?{' '}
                                <button
                                    onClick={() => navigate('/register')}
                                    className='text-blue-600 hover:text-blue-700 font-bold hover:underline transition-colors'
                                >
                                    Sign up
                                </button>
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

export default Forgot