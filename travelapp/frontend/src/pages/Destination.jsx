import React, { useEffect, useState } from 'react'
import Pagination from '@mui/material/Pagination'
import natural from '../assets/images/natural.avif'
import river from '../assets/images/river.jpg'
import axios from 'axios'
import { API } from '../utils/api'
import { Link, useNavigate } from 'react-router-dom'
import NoListings from './NoListings'
import { PiTreePalmDuotone } from "react-icons/pi";
import { GrLocation } from "react-icons/gr";
import { GiCharacter } from "react-icons/gi";
import { BiSearch } from 'react-icons/bi'
import { useSnackbar } from 'notistack';
import Quote from './Quote'
import CircularProgress from '@mui/material/CircularProgress'
import Stack from '@mui/material/Stack';

function Destination() {
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const itemsPerPage = 6;
    
    // search handle state
    const [packages, setPackages] = useState(null);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [memberGroup, setMemberGroup] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const displayData = packages !== null ? packages : data;
    const pageCount = Math.ceil(displayData.length / itemsPerPage);
    const paginatedData = displayData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

    const [progress, setProgress] = React.useState(0);

    React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);


    const handlePageChange = (_event, value) => {
        setPage(value);
    };

    const fechData = async () => {
        try {
            const res = await axios.get(`${API}/api/package/all`);
            setData(res.data.data);
            setPackages(null);

        } catch (error) {
            enqueueSnackbar('server error', { variant: 'error' })
            console.error("error fech destination", error.message);

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fechData();
    }, [])

    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/package/search`, {
                params: {
                    search,
                    environment: category,
                    maxGroupSize: memberGroup,
                    budget: maxPrice,
                },
            });

            const result = res.data.data || res.data;
            setPackages(result);
            setPage(1);
        } catch (err) {
            console.log(err);
            enqueueSnackbar('Search failed', { variant: 'error' });
        }
    };

    if (loading) return 
    <p className='text-center mt-50'>
        <Stack>
        <CircularProgress
            enableTrackSlot
            variant="determinate"
            color="secondary"
            value={progress}
            aria-label="Upload photos"
            className='text-amber-500'
        />
        </Stack>
    </p>

    return (
        <div className='select-none'>
            <div className='h-100 sm:h-120 lg:h-140 bg-cover bg-bottom bg-fixed relative' style={{ backgroundImage: `url(${natural})` }}>
                <div className='absolute bg-black/30 h-full w-12/12 top-0 left-1/2 -translate-x-1/2'></div>
                <div className='absolute h-full w-full flex justify-center items-end py-30'>
                    <h1 className='font-bold text-white text-4xl max-[425px]:text-3xl md:text-5xl lg:text-6xl'>Tour List</h1>
                </div>
            </div>
            <div className='w-full flex justify-center items-center py-16 md:py-20'>
                <div className='w-10/12'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 justify-center items-start shadow-xl'>
                            <div className='p-4 md:p-5 lg:p-7 flex flex-col lg:border-e border-gray-300'>
                                <p className='text-amber-500 font-bold'>DESTINATION</p>
                                <div className='flex items-center gap-1'>
                                    <p className='mt-2 text-gray-500 '><BiSearch /></p>
                                    <input value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={handleSearch} type="search" placeholder='search..' className='w-full min-w-0 text-gray-500 mt-1' />
                                </div>
                            </div>
                            <div className='p-4 md:p-5 lg:p-7 flex flex-col text-left lg:border-e border-gray-300'>
                                <p className='text-amber-500 font-bold'>ENVIRONMENT</p>
                                <select value={category} onChange={(e) => setCategory(e.target.value)} onKeyDown={handleSearch}  className='w-full min-w-0 text-gray-500 mt-1'>
                                    <option value=''>catagory</option>
                                    <option value='River'>River</option>
                                    <option value='City center'>City center</option>
                                    <option value='Mountain'>Mountain</option>
                                    <option value='School'>School</option>
                                </select>
                            </div>
                            <div className='p-4 md:p-5 lg:p-7 flex flex-col text-left lg:border-e border-gray-300'>
                                <p className='text-amber-500 font-bold'>MEMBER</p>
                                <select value={memberGroup} onChange={(e) => setMemberGroup(e.target.value)} onKeyDown={handleSearch} className='w-full min-w-0 text-gray-500 mt-1'>
                                    <option value=''>Member</option>
                                    <option value={5}>5</option>
                                    <option value={10}>10</option>
                                    <option value={15}>15</option>
                                    <option value={20}>20</option>
                                </select>
                            </div>
                            <div className='p-4 md:p-5 lg:p-7'>
                                <p className='text-amber-500 font-bold'>PRICE LIMIT</p>
                                <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}onKeyDown={handleSearch}  className='w-full min-w-0 text-gray-500 mt-1'>
                                    <option value=''>Budget</option>
                                    <option value={3000}>3000</option>
                                    <option value={5000}>5000</option>
                                    <option value={7000}>7000</option>
                                    <option value={8000}>8000</option>
                                    <option value={10000}>10000</option>
                                    <option value={13000}>13000</option>
                                    <option value={16000}>16000</option>
                                    <option value={20000}>20000</option>
                                </select>
                            </div>
                        <button onClick={handleSearch} className='bg-amber-500 h-14 lg:h-35 font-bold w-full text-white hover:bg-amber-600'>SEARCH</button>
                    </div>
                    {displayData.length === 0 ? (
                        <>
                            <NoListings
                                title='No Destinations Found'
                                description='We could not find any destination packages right now. Please try again later or change your search filters.'
                            />
                            <div className='mt-20'>
                                <div className='relative h-70 bg-cover bg-center' style={{ backgroundImage: `url(${river})` }}>
                                    <div className='absolute bg-black/50 top-0 left-1/2 -translate-x-1/2 h-70 w-12/12'></div>
                                    <div className='absolute flex flex-col justify-center items-center h-full w-full'>
                                        <p className='font-bold text-white text-2xl max-[425px]:text-xl md:text-3xl'>We Are Pacific A Travel Agency</p>
                                        <p className='text-white text-base md:text-xl mt-1 px-5 text-center'>We can manage your dream building A small river named Duden flows by their place</p>
                                        <Link to={'/contact'} className='bg-amber-500 hover:bg-amber-600 text-white rounded-sm px-4 py-2 mt-5'>Ask For A Quote</Link>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className='text-center mt-20'>
                                <h1 className='text-amber-500 font-bold text-xl' style={{ fontFamily: "cursive" }}>destination</h1>
                                <p className='font-bold text-4xl max-[425px]:text-3xl md:text-5xl'>Tour Destination</p>
                            </div>
                            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center gap-x-6 lg:gap-x-10 gap-y-5 mt-15'>
                                {paginatedData.map((item) => (
                                    <div onClick={() => navigate(`/destination/${item._id}`)} key={item._id}>
                                        <div className='rounded-2xl shadow-sm hover:shadow-xl group hover:-translate-y-0.5 duration-300'>
                                            <div className='relative h-60 flex justify-center items-center overflow-hidden rounded-t-2xl'>
                                                <img src={`${item.images[0]}`} alt="" className='h-full w-full object-cover group-hover:scale-102 duration-300' />
                                                <p className='text-white bg-amber-500 absolute left-0 rounded-ss-2xl font-bold rounded-br-2xl top-0 px-6 py-1 text-xl'>₹ {item.priceperday}/day</p>
                                            </div>
                                            <div className='bg-white rounded-b-2xl p-5 '>
                                                <p className='text-red-500 font-bold'>{item.totaldays} Days Tours</p>
                                                <p className='font-bold text-xl max-[425px]:text-lg md:text-2xl group-hover:text-amber-500 truncate '>{item.name}</p>
                                                <div className='flex items-center gap-2 mt-2'>
                                                    <p className='text-gray-500'><GrLocation /></p>
                                                    <p className='font-semibold text-gray-500 text-sm truncate'>{item.location}</p>
                                                </div>
                                                <div className='flex justify-between items-center border-t border-gray-300 mt-2 py-1'>
                                                    <div className='flex flex-wrap justify-start items-center gap-x-3 gap-y-1'>
                                                        <div className='flex items-center mt-1 gap-1'>
                                                            <p className='text-gray-500'><PiTreePalmDuotone /></p>
                                                            <p className='text-xs md:text-sm text-gray-500'>Near {item.environment}</p>
                                                        </div>
                                                        <div className='flex items-center mt-1 gap-1'>
                                                            <p><GiCharacter className='text-gray-500' /></p>
                                                            <p className='text-xs md:text-sm text-gray-500'>max. {item.maxGroupSize} person</p>
                                                        </div>
                                                    </div>
                                                    <p className='font-bold cursor-pointer text-amber-500 '>Book →</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                            </div>
                            {displayData.length >= 7 ?
                                <>
                                    <div className='flex justify-center mt-10'>
                                        <Pagination
                                            count={pageCount}
                                            page={page}
                                            onChange={handlePageChange}
                                            color='primary'
                                        />
                                    </div>
                                </>
                                :
                                <></>
                            }
                            <Quote/>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Destination