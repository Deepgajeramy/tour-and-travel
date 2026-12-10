import React from 'react'
import icon from '../assets/images/icon.jpg'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import { useData } from '../context/DataContext'
import { BiSolidHide } from "react-icons/bi";
import { BiSolidShow } from "react-icons/bi";
import { useSnackbar } from 'notistack';

function Login() {
    const { enqueueSnackbar } = useSnackbar();
    const { user, adminLogin } = useData();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(true)

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();

        const result = await adminLogin(email, password);

        if (result.success) {
            enqueueSnackbar("login successfully", { variant: 'success' })
            navigate("/")
            
        } else {
            enqueueSnackbar(result.message , {variant: "error"});
        }
    };

    return (
        <div className='min-h-screen flex justify-center items-center'>
            <form onSubmit={handleLogin} className='w-100 mx-auto bg-white rounded-2xl border-2 border-gray-200 p-5'>
                <div className='w-full flex justify-center items-center'>
                    <p className='flex justify-center items-center bg-gray-100 p-2 rounded-full'>
                        <img src={icon} alt="" className='w-18 h-18 rounded-full' />
                    </p>
                </div>
                <div className='text-center mt-3'>
                    <p className='font-bold text-xl' style={{ fontFamily: "math" }}>Welcome back</p>
                    <p className='text-sm text-gray-500'>Please enter your detail to login</p>
                </div>

                <div className='mt-4'>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email id' className='p-1 w-full border-b-2 border-purple-400 !outline-0 ' />
                </div>
                <div className='flex justify-between'>
                    <input type={showPassword ? "password" : "text"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' className='p-1 w-full border-b-2 border-purple-400 !outline-0 ' />
                    <div onClick={() => setShowPassword(!showPassword)} className='flex items-center text-2xl text-gray-500 '>
                        {showPassword ? < BiSolidShow /> : <BiSolidHide onClick={showPassword} />}
                    </div>
                </div>
                <div className='flex justify-between items-center gap-10 mt-2'>
                    <div className='flex gap-1'>
                        <input type="checkbox" className='!outline-0' />
                        <p>Remember me</p>
                    </div>
                    <p className='underline text-gray-500'>Forgot Password?</p>
                </div>
                <button type='submit' className='w-full bg-purple-600 text-white rounded-lg p-1 mt-5 hover:bg-purple-800'>Sign In</button>
            </form>
        </div>
    )
}

export default Login;