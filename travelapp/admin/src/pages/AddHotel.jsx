import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API } from '../utils/api'
import { useSnackbar } from 'notistack';

function AddHotel() {
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();
    const [images, setImages] = useState([]);
    const [form, setForm] = useState({
        name: "",
        description: "",
        priceperday: "",
        state: "",
        location: "",
        environment: "",
        building: "",
        note: "",
    })

    const handlSubmit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.description || !form.priceperday || !form.state || !form.location || !form.environment || !form.building || !form.note || images.length === 0) {
            enqueueSnackbar("Fill All fields", { variant: 'warning' });
            return;
        }

        try {
            const payload = new FormData();
            Object.keys(form).forEach((key) => {
                payload.append(key, form[key]);
            })

            images.forEach((image) => {
                payload.append("images", image);
            });

            const res = await axios.post(`${API}/api/hotel/create`, payload, {
                headers: {
                    "content-type": "multipart/form-data",
                }
            });
            console.log(res.data);
            enqueueSnackbar("Hotel Created Successfully", { variant: 'success' });
            navigate("/hotellist")

        } catch (error) {
            console.log(error.response?.data);
            enqueueSnackbar(
                error.response?.data?.error ||
                error.response?.data?.message ||
                "Server Error",
                { variant: 'error' }
            )
        }
    }

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;

        if (type === "file") {
            setImages(Array.from(files));
        } else {
            setForm({
                ...form,
                [name]: value,
            });
        }
    };

    return (
        <>
            <div className='flex justify-between items-center'>
                <p className='font-bold text-2xl'>Add Hotel</p>
                <Link to={'/hotellist'} className='bg-black text-white p-2 font-bold hover:bg-black/80 rounded-lg'>Go to Hotel list</Link>
            </div>
            <form onSubmit={handlSubmit} className='bg-white border border-gray-300 rounded-2xl mt-10 p-10'>
                <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4'>
                    <div>
                        <label className='text-gray-500'>Hotel Name</label><br />
                        <input name='name' onChange={handleChange} type="text" className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                    </div>
                    <div>
                        <label className='text-gray-500'>description</label><br />
                        <input name='description' onChange={handleChange} type="text" className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                    </div>
                    <div>
                        <label className='text-gray-500'>Price/day</label><br />
                        <input name='priceperday' onChange={handleChange} type="number" className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                    </div>
                    <div>
                        <label className='text-gray-500'>state</label><br />
                        <input name='state' onChange={handleChange} type="text" className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                    </div>
                    <div>
                        <label className='text-gray-500'>Location</label><br />
                        <input name='location' onChange={handleChange} type="text" className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                    </div>
                    <div>
                        <label className="text-gray-500">Environment</label><br />
                        <select name="environment" onChange={handleChange} className="w-full mt-2 p-2 border border-gray-300 rounded-sm outline-0 ">
                            <option>.</option>
                            <option>River</option>
                            <option>City center</option>
                            <option>Mountain</option>
                            <option>School</option>
                        </select>
                    </div>
                </div>
                <div className='mt-4'>
                    <label className='text-gray-500'>Building no.</label>
                    <input name='building' onChange={handleChange} type="number" min={1} className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                </div>
                <div className='mt-4'>
                    <label className='text-gray-500'>Note</label>
                    <textarea name='note' onChange={handleChange} placeholder='any notes...' className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                </div>
                <div className='mt-4'>
                    <label className='text-gray-500'>Images <span className='text-slate-500 text-sm'>(max. 3 image can select) </span></label>
                    <input name='images' onChange={handleChange} type="file" multiple={true} className='w-full mt-2 p-2 border border-gray-300 rounded-sm' />
                </div>
                {images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                        {images.map((image, index) => (
                            <div key={index} className="border rounded-lg overflow-hidden">
                                <img
                                    src={URL.createObjectURL(image)}
                                    alt={`preview-${index}`}
                                    className="w-full h-32 object-cover"
                                />
                            </div>
                        ))}
                    </div>
                )}
                <div className='flex gap-3 mt-5'>
                    <button className='bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm'>Add Hotel</button>
                    <button className='bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm'>Cancel</button>
                </div>
            </form>
        </>
    )
}

export default AddHotel