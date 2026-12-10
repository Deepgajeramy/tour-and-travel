import React, { useState } from 'react'
import natural from '../assets/images/natural.avif'
import { BiArrowBack, BiSolidHide, BiSolidShow } from 'react-icons/bi'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { API } from '../utils/api'
import { RiLockPasswordLine } from 'react-icons/ri'

function ResetPassword() {
    const { token } = useParams()
    const navigate = useNavigate()
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(true)
    const [showConfirm, setShowConfirm] = useState(true)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')

        if (!password || !confirmPassword) {
            setError('Both fields are required.')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        setIsLoading(true)
        try {
            await axios.post(`${API}/api/user/reset-password/${token}`, { password })
            setMessage('Your password has been reset successfully. Redirecting to login...')
            setTimeout(() => {
                navigate('/login')
            }, 2200)
        } catch (err) {
            const responseMessage = err?.response?.data?.message || 'Unable to reset password. Please try again.'
            setError(responseMessage)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div
            className='min-h-screen flex items-center justify-center bg-fixed bg-cover bg-center select-none relative overflow-hidden'
            style={{ backgroundImage: `url(${natural})` }}
        >
            <div className='absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black/80'></div>
            <div className='relative z-10 w-full max-w-lg px-4 sm:px-6 mt-16'>
                <div className='bg-white/95 backdrop-blur-2xl rounded-[2rem] shadow-2xl p-5 sm:p-8 border border-white/20'>
                    <div className='text-center mb-8'>
                        <h1 className='text-3xl max-[425px]:text-2xl md:text-4xl font-bold text-slate-900 mb-3'>Reset Password</h1>
                        <p className='text-gray-600 text-sm'>Set a new password for your account using the secure reset link.</p>
                    </div>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div className='relative group'>
                            <label className='block text-sm font-semibold text-gray-700 mb-3'>New Password</label>
                            <input
                                type={showPassword ? "password" : "text"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder='Enter new password'
                                className='w-full px-10 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-300 text-gray-900'
                                required
                            />
                            <RiLockPasswordLine className='absolute left-4 top-12 text-gray-400 group-focus-within:text-purple-500 transition-colors text-xl' />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className='absolute right-4 top-12 text-gray-400 hover:text-purple-500 transition-colors text-xl'
                            >
                                {showPassword ? <BiSolidHide /> : <BiSolidShow />}
                            </button>

                        </div>

                        <div className='relative group'>
                            <label className='block text-sm font-semibold text-gray-700 mb-3'>Confirm Password</label>
                            <input
                                type={showConfirm ? 'password' : 'text'}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder='Confirm new password'
                                className='w-full px-10 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-300 text-gray-900'
                                required
                            />
                            <RiLockPasswordLine className='absolute left-4 top-12 text-gray-400 group-focus-within:text-purple-500 transition-colors text-xl' />
                            <button
                                type="button"
                                onClick={() => setShowConfirm((s) => !s)}
                                className='absolute right-4 top-12 text-gray-400 hover:text-purple-500 transition-colors text-xl'
                            >
                                {showConfirm ? <BiSolidHide /> : <BiSolidShow />}
                            </button>
                        </div>

                        {error && (
                            <div className='rounded-2xl bg-red-100 text-red-700 p-3 text-sm text-center'>{error}</div>
                        )}
                        {message && (
                            <div className='rounded-2xl bg-green-100 text-green-700 p-3 text-sm text-center'>{message}</div>
                        )}

                        <button
                            type='submit'
                            disabled={isLoading}
                            className='w-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-bold py-3 rounded-2xl shadow-lg hover:shadow-xl transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed'
                        >
                            {isLoading ? 'Resetting...' : 'Reset Password'}
                        </button>
                    </form>

                    <div className='mt-8 text-center text-sm text-gray-600'>
                        <p>
                            Already remembered your password?{' '}
                            <button
                                onClick={() => navigate('/login')}
                                className='text-sky-600 font-semibold hover:text-sky-700'
                            >
                                Login now
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ResetPassword
