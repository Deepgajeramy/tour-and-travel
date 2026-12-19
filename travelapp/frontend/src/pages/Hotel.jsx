import React, { useEffect, useState } from 'react'
import Stack from '@mui/material/Stack'
import Pagination from '@mui/material/Pagination'
import natural from '../assets/images/natural.avif'
import { API } from '../utils/api'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { PiTreePalmDuotone } from 'react-icons/pi'
import { GrLocation } from 'react-icons/gr'
import NoListings from './NoListings'
import { useSnackbar } from 'notistack';
import { BiSearch } from 'react-icons/bi'
import Quote from './Quote'
import CircularProgress from '@mui/material/CircularProgress'

function Hotel() {
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const itemsPerPage = 6;
    const [loading, setLoading] = useState(true);

    //search handle state
    const [hotels, setHotels] = useState(null);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [state, setState] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const displayData = hotels !== null ? hotels : data;
    const pageCount = Math.ceil(displayData.length / itemsPerPage);
    const paginatedData = displayData.slice((page - 1) * itemsPerPage, page * itemsPerPage);


    const handlePageChange = (_event, value) => {
        setPage(value);
    };

    const fechData = async () => {
        try {
            const res = await axios.get(`${API}/api/hotel/all`);
            setData(res.data.data);

        } catch (error) {
            enqueueSnackbar('server error', { variant: 'error' })
            console.error("failed to fech hotel", error?.message);

        }finally{
            setLoading(false)
        }
    }

    useEffect(() => {
        fechData();
    }, [])

    const handleSearch = async () => {
        try {
            const res = await axios.get(`${API}/api/hotel/search`, {
                params: {
                    search,
                    environment: category,
                    state: state,
                    maxprice: maxPrice,
                },
            });

            const result = res.data.data || res.data;
            setHotels(result);
            setPage(1);
        } catch (err) {
            console.log(err);
        }
    };

    if (loading) return 
        <p className='text-center mt-50'>
            <CircularProgress
                enableTrackSlot
                variant="determinate"
                color="secondary"
                value={progress}
                aria-label="Upload photos"
                className='text-amber-500'
            />
        </p>

    return (
        <div className='select-none'>
            <div className='h-100 sm:h-120 lg:h-140 bg-cover bg-bottom bg-fixed relative' style={{ backgroundImage: `url(${natural})` }}>
                <div className='absolute bg-black/30 h-full w-12/12 top-0 left-1/2 -translate-x-1/2'></div>
                <div className='absolute h-full w-full flex justify-center items-end py-30'>
                    <h1 className='font-bold text-white text-4xl max-[425px]:text-3xl md:text-5xl lg:text-6xl'>Hotel</h1>
                </div>
            </div>
            <div className='w-full flex justify-center items-center py-16 md:py-20'>
                <div className='w-10/12'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 justify-between items-start shadow-xl'>
                        {/* <div className='flex flex-col md:flex-row items-center py-3'> */}
                        <div className='p-4 md:p-5 lg:p-7 flex flex-col lg:border-e border-gray-300'>
                            <p className='text-amber-500 font-bold uppercase'>hotel</p>
                            <div className='flex items-center gap-1'>
                                <p className='mt-2 text-gray-500 '><BiSearch /></p>
                                <input value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={handleSearch} type="search" placeholder='search..' className='w-full min-w-0 text-gray-500 mt-1' />
                            </div>
                        </div>
                        <div className='p-4 md:p-5 lg:p-7 flex flex-col text-left lg:border-e border-gray-300'>
                            <p className='text-amber-500 font-bold'>ENVIRONMENT</p>
                            <select value={category} onChange={(e) => setCategory(e.target.value)} onKeyDown={handleSearch} className='w-full min-w-0 text-gray-500 mt-1'>
                                <option value=''>catagory</option>
                                <option value='River'>River</option>
                                <option value='City center'>City center</option>
                                <option value='Mountain'>Mountain</option>
                                <option value='School'>School</option>
                            </select>
                        </div>
                        <div className='p-4 md:p-5 lg:p-7 flex flex-col text-left lg:border-e border-gray-300'>
                            <p className='text-amber-500 font-bold uppercase'>state</p>
                            <div className='flex gap-1 items-center'>
                            <p className='mt-2 text-gray-500 '><BiSearch /></p>
                            <input value={state} onChange={(e) => setState(e.target.value)} onKeyDown={handleSearch} type="search" placeholder='search..' className='w-full min-w-0 text-gray-500 mt-1' />
                            </div>
                        </div>
                        <div className='p-4 md:p-5 lg:p-7'>
                            <p className='text-amber-500 font-bold'>PRICE LIMIT</p>
                            <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} onKeyDown={handleSearch} className='w-full min-w-0 text-gray-500 mt-1'>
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
                        {/* </div> */}
                        <button onClick={handleSearch} className='bg-amber-500 h-14 lg:h-35 font-bold w-full text-white hover:bg-amber-600'>SEARCH</button>
                    </div>
                    {displayData.length === 0 ? (
                        <NoListings
                            title='No Hotel Found'
                            description='We could not find any hotels right now. Please check again later or explore other pages.'
                        />
                    ) : (
                        <>
                            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center gap-y-5 gap-x-6 lg:gap-x-10 mt-20'>
                                {paginatedData.map((item) => (
                                    <div onClick={() => navigate(`/hotel/${item._id}`)} key={item._id}>
                                        <div className='relative group hover:transition-all hover:-translate-y-1 duration-100 '>
                                            <div className='rounded-2xl shadow-sm hover:shadow-xl group hover:-translate-y-0.5 duration-300'>
                                                <div className='relative flex justify-center items-center h-60 overflow-hidden rounded-t-2xl'>
                                                    <img src={`${item.images[0]}`} alt={item.name} className='h-full w-full object-cover group-hover:scale-102 duration-300' />
                                                    <p className='text-white bg-amber-500 rounded-br-2xl absolute left-0 rounded-ss-2xl top-0 px-6 py-1 text-xl font-bold'>₹ {item.priceperday}/day</p>
                                                </div>
                                                <div className='bg-white rounded-b-2xl p-5'>
                                                    <p className='font-bold text-xl max-[425px]:text-lg md:text-2xl group-hover:text-amber-500 truncate '>{item.name}</p>
                                                    <p className='font-semibold text-sm text-gray-500 mt-1 truncate'>{item.description}</p>
                                                    <div className='flex justify-between items-center mt-2 border-t border-gray-300'>
                                                        <div className='flex flex-col'>
                                                            <div className='flex items-center gap-1 mt-1'>
                                                                <p className='text-gray-500'><GrLocation /></p>
                                                                <p className='text-gray-500 text-sm block'>{item.location}</p>
                                                            </div>
                                                            <div className='flex items-center gap-1 mt-1'>
                                                                <p className='text-gray-500'><PiTreePalmDuotone /></p>
                                                                <p className='text-sm text-gray-500 mt-1'>Near {item.environment}</p>
                                                            </div>
                                                        </div>
                                                        <p className='text-amber-500 cursor-pointer font-semibold'>Book →</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {data.length >= 7 ?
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
                                <>
                                </>
                            }
                        </>
                    )}
                    <Quote/>
                </div>
            </div>
        </div>
    )
}

export default Hotel