import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { API } from '../utils/api';
import { useSnackbar } from 'notistack';

function InquiryEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();
    const [formData, setFormData] = useState({
        name: '',
        email: "",
        subject: "",
        message: "",
        status : "",
    })

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await axios.get(`${API}/api/inquiry/${id}`)
                const product = res.data.data;
                setFormData({
                    name: product.name,
                    email: product.email,
                    subject: product.subject,
                    message: product.message,
                    status: product.status,
                })

            } catch (error) {
                enqueueSnackbar('Error fetching inquiry: ' + (error.response?.data?.message || error.message), { variant: 'error' });
                navigate('/inquirylist')
            }
        }
        fetch();
    }, [id, navigate])

    const handleChange = (e) => {
        const { value, name } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        try {

            e.preventDefault();

            const response = await axios.put(`${API}/api/inquiry/${id}`, formData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.status === 200) {
                enqueueSnackbar('Inquiry Updated Successfully', { variant: 'success' });
                navigate('/inquirylist');
            }

        } catch (error) {
            enqueueSnackbar('Error updating inquiry: ' + (error.response?.data?.message || error.message), { variant: 'error' });
            console.error('Inquiry update error:', error);
        }
    }

    return (
        <>
            <p className='font-bold text-2xl'>Edit Customer Inquiry</p>
            <form onSubmit={handleSubmit} className='bg-white border border-gray-200 rounded-2xl mt-10 p-10'>
                <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-5'>
                    <div>
                        <label className='text-gray-500'>Name</label><br />
                        <input name='name' value={formData.name} onChange={handleChange} type="text" className='w-full text-gray-500 mt-2 p-2 border border-gray-300 rounded-sm' readOnly />
                    </div>
                    <div>
                        <label className='text-gray-500'>Email</label><br />
                        <input name='email' value={formData.email} onChange={handleChange} type="text" className='w-full text-gray-500 mt-2 p-2 border border-gray-300 rounded-sm' readOnly />
                    </div>
                </div>
                <div className='mt-3'>
                    <label className='text-gray-500'>Subject</label><br />
                    <textarea name='subject' value={formData.subject} onChange={handleChange} type="date" className='w-full text-gray-500 mt-2 p-2 border border-gray-300 rounded-sm' readOnly />
                </div>
                <div className='mt-3'>
                    <label className='text-gray-500'>Message</label><br />
                    <textarea name='message' value={formData.message} onChange={handleChange} type="date" className='w-full text-gray-500 mt-2 p-2 border border-gray-300 rounded-sm' readOnly />
                </div>
                <div className='mt-5'>
                    <select name="status" value={formData.status}  onChange={handleChange} className='w-3/12 p-2 border border-gray-300 rounded-sm'>
                        <option value="New">New</option>
                        <option value="Replied">repliyed</option>
                        <option value="Archived">archived</option>
                    </select>
                </div>
                <div className='flex gap-3 mt-5'>
                    <button className='bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm'>Update inquiry</button>
                    <button className='bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm'>Cancel</button>
                </div>
            </form>
        </>
    )
}

export default InquiryEdit;