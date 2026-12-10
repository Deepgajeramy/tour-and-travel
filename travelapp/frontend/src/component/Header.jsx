import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { useAuth } from '../utils/AuthContext';


function Header() {
    const { user, isAdmin, logout } = useAuth();

    const [open, setOpen] = useState(false);
    const [scroll, setScroll] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        setOpen(false)
        navigate('/login');
    };
    const colors = [
        "bg-red-500",
        "bg-rose-500",
        "bg-cyan-500",
        "bg-amber-700",
        "bg-sky-500",
        "bg-pink-500",
    ];

    const color =
        colors[(user?.name?.charCodeAt(0) || 0) % colors.length];

    // navbar scroll background change
    useEffect(() => {

        const handleScroll = () => {

            if (window.scrollY > 50) {
                setScroll(true);
            } else {
                setScroll(false);
            }

        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    const nav = [
        {
            title: "Home",
            link: "/"
        },
        {
            title: "About",
            link: "/about"
        },
        {
            title: "Destination",
            link: "/destination"
        },
        {
            title: "Hotel",
            link: "/hotel"
        },
        {
            title: "Blog",
            link: "/blog"
        },
        {
            title: "Contact",
            link: "/contact"
        },
    ]


    return (
        <div className='select-none text-'>
            {/* Navbar */}
            <div
                className={`fixed top-0 left-0 w-full z-50 flex justify-center items-center py-4 transition-all duration-300 backdrop-blur-md
                ${scroll ? "bg-white/95 shadow-md" : "bg-slate-900/90 shadow-sm"}`}
            >

                <div className='w-10/12'>

                    <div className='flex justify-between items-center'>

                        {/* Logo */}
                        <div>
                            <p className={`${scroll ? "text-black" : "text-white"} text-2xl md:text-3xl font-bold`}>
                                Pacific
                            </p>

                            <p className='text-sm text-orange-500 font-bold tracking-[2px]'>
                                TRAVEL AGENCY
                            </p>
                        </div>

                        {/* Desktop Menu */}

                        <div className='hidden lg:flex items-center gap-8'>

                            {nav.map((data, i) => (

                                <NavLink
                                    key={i}
                                    to={data.link}
                                    className={
                                        `${scroll ? "text-black" : "text-white"}
                                        font-semibold transition  `
                                    }
                                >
                                    {data.title}
                                </NavLink>
                            ))}
                        </div>
                        <div className='hidden lg:flex items-center space-x-4'>
                            {user ? (
                                <>
                                    <button
                                        onClick={handleLogout}
                                        className='bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md transition-colors font-medium'
                                    >
                                        Logout
                                    </button>

                                    <Link to={'/profile'} className={`${color} text-white size-10 rounded-full flex justify-center items-center uppercase font-bold text-xl cursor-pointer `} >{user.name[0]}</Link>

                                </>
                            ) : (
                                <>
                                    <NavLink to={'/login'} className={`${scroll ? "text-black" : "text-white"} font-semibold color-from transition`}>Login</NavLink>
                                    <Link to={'/register'} className='text-white bg-amber-500 px-4 py-1 rounded-sm font-semibold transition'>Register</Link>
                                </>
                            )}
                        </div>


                        {/* Mobile Menu Icon */}
                        <div className='flex lg:hidden items-center gap-3 sm:gap-5'>

                            {
                                open ?

                                    <HiOutlineXMark
                                        onClick={() => setOpen(false)}
                                        className={`${scroll ? "text-black" : "text-white"} text-3xl cursor-pointer`}
                                    />

                                    :

                                    <HiOutlineBars3
                                        onClick={() => setOpen(true)}
                                        className={`${scroll ? "text-black" : "text-white"} text-3xl cursor-pointer`}
                                    />
                            }
                            {user ? (
                                <>
                                    <Link to={'/profile'} className={`${color} text-white size-10 rounded-full flex justify-center items-center uppercase font-bold text-xl cursor-pointer `} >{user.name[0]}</Link>
                                </>
                            ) : (
                                <></>
                            )}

                        </div>

                    </div>

                </div>

            </div>

            {/* Mobile Menu */}
            {
                open &&

                <div className='flex justify-center items-center w-full fixed top-20 left-0 bg-slate-900/95 shadow-lg z-40 lg:hidden backdrop-blur-md'>

                    <div className="w-10/12 grid grid-cols-2 py-5 gap-x-4 gap-y-3">

                        {
                            nav.map((data, i) => (

                                <NavLink
                                    key={i}
                                    to={data.link}
                                    onClick={() => setOpen(false)}
                                    className='text-white hover:bg-white/10 w-full p-2 rounded-sm transition-colors duration-300 font-semibold'
                                >
                                    {data.title}
                                </NavLink>

                            ))
                        }
                        {user ? (
                            <>
                                <div
                                    onClick={handleLogout}
                                    className='font-semibold border border-amber-500 text-amber-500 hover:outline-2 outline-amber-500 text-center w-full duration-300 transition-colors rounded-sm p-2'
                                >
                                    Logout
                                </div>
                            </>
                        ) : (
                            <>
                                <NavLink onClick={() => setOpen(false)} to={'/login'} className="font-semibold text-white hover:bg-white/10 p-2 w-full duration-300 transition-colors rounded-sm">Login</NavLink>
                                <Link onClick={() => setOpen(false)} to={'/register'} className='text-white hover:bg-white/10 w-full duration-300 p-2 transition-colors rounded-sm font-semibold'>Register</Link>
                            </>
                        )}
                    </div>

                </div>
            }

        </div >
    )
}

export default Header;

