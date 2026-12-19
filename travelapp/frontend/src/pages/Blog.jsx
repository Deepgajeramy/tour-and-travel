import React, { useEffect, useState } from 'react'
import Stack from '@mui/material/Stack'
import Pagination from '@mui/material/Pagination'
import natural from '../assets/images/natural.avif'
import axios from 'axios'
import { API } from '../utils/api'
import { useNavigate } from 'react-router-dom'
import NoListings from './NoListings'
import { useSnackbar } from 'notistack';
import Quote from './Quote'
import CircularProgress from '@mui/material/CircularProgress'

function Blog() {
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const itemsPerPage = 6;
    const pageCount = Math.ceil(data.length / itemsPerPage);
    const paginatedData = data.slice((page - 1) * itemsPerPage, page * itemsPerPage);

    const handlePageChange = (_event, value) => {
        setPage(value);
    };

    const fetch = async () => {
        try {
            const res = await axios.get(`${API}/api/blog/all`);
            setData(res.data.data);

        } catch (error) {
            enqueueSnackbar('server error', { variant: 'error' })
            console.error("failed to fech hotel", error?.message);

        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetch();
    }, [])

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
        <div>
            <div className='h-100 sm:h-120 lg:h-140 bg-cover bg-bottom bg-fixed relative select-none' style={{ backgroundImage: `url(${natural})` }}>
                <div className='absolute bg-black/30 h-full w-12/12 top-0 left-1/2 -translate-x-1/2'></div>
                <div className='absolute h-full w-full flex justify-center items-end py-30'>
                    <h1 className='font-bold text-white text-4xl max-[425px]:text-3xl md:text-5xl lg:text-6xl'>Blog</h1>
                </div>
            </div>
            <div className='w-full flex justify-center items-center py-16 md:py-20 select-none'>
                <div className='w-10/12'>
                    <div className='text-center'>
                        <h1 className='text-amber-500 font-bold text-xl' style={{ fontFamily: "cursive" }}>Our Blog</h1>
                        <p className='font-bold text-4xl max-[425px]:text-3xl md:text-5xl mt-2'>Recent Post</p>
                    </div>
                    {data.length === 0 ? (
                        <NoListings
                            title='No Blog Found'
                            description='We could not find any blog posts right now. Please check again later or explore other pages.'
                        />
                    ) : (
                        <>
                            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center gap-y-5 gap-x-6 lg:gap-x-10 mt-10'>
                                {paginatedData.map((item) => (
                                    <div key={item._id}>
                                        <div onClick={() => navigate(`/blog/${item._id}`)} className='relative group hover:transition-all hover:-translate-y-1 duration-100'>
                                            <div className='rounded-2xl shadow-sm hover:shadow-xl group hover:-translate-y-0.5 duration-300'>
                                                <div className='relative flex justify-center items-center h-60 overflow-hidden rounded-t-2xl'>
                                                    <img src={`${item.images[0]}`} alt="" className='h-full w-full object-cover group-hover:scale-102 duration-300' />
                                                </div>
                                                <div className='bg-white rounded-b-2xl p-5'>
                                                    <p className='font-bold text-xl max-[425px]:text-lg md:text-2xl group-hover:text-amber-500 truncate'>{item.name}</p>
                                                    <p className='text-sm md:text-base text-gray-500 mt-1 truncate'>{item.description}</p>
                                                    <button className='bg-amber-500 text-white font-bold rounded-lg px-4 py-2 mt-2'>Read more</button>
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
        </div >
    )
}

export default Blog