import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API } from '../utils/api'
import { useSnackbar } from 'notistack';

function HotelEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { enqueueSnackbar } = useSnackbar();
    const [images, setImages] = useState([])
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        priceperday: "",
        state: "",
        location: "",
        environment: "",
        building: "",
        note: "",
        oldImage: null
    })

    useEffect(() => {
        const fech = async () => {
            try {
                const res = await axios.get(`${API}/api/hotel/${id}`)
                const product = res.data.data
                setFormData({
                    name: product.name,
                    description: product.description,
                    priceperday: product.priceperday,
                    state: product.state,
                    location: product.location,
                    environment: product.environment,
                    building: product.building,
                    note: product.note,
                    oldImage: product.images,
                })
            } catch (error) {
                enqueueSnackbar('Error fetching Hotel: ' + (error.response?.data?.message || error.message), { variant: 'error' });
                navigate('/hotellist')
            }
        }
        fech()
    }, [id, navigate])

    const handleChange = (e) => {
        const { value, type, files, name } = e.target;
        if (type === 'file') {
            setImages(Array.from(files))
        } else {
            setFormData({
                ...formData,
                [name]: type === 'file' ? files[0] : value
            })
        }
    }

    const handleSubmit = async (e) => {
        try {

            e.preventDefault();

            // Validate form data
            if (!formData.name
                || !formData.description
                || !formData.priceperday
                || !formData.state
                || !formData.location
                || !formData.environment
                || !formData.building
                || !formData.note
            ) {
                enqueueSnackbar('Please fill all fields', { variant: 'warning' });
                return;
            }

            const payload = new FormData();
            Object.keys(formData).forEach((key) => {
                payload.append(key, formData[key]);
            })

            images.forEach((img) => {
                payload.append("images", img)
            })

            const response = await axios.put(`${API}/api/hotel/${id}`, payload);

            if (response.status === 200) {
                enqueueSnackbar('Hotel Updated Successfully', { variant: 'success' });
                navigate('/hotellist');
            }

        } catch (error) {
            enqueueSnackbar('Error updating hotel: ' + (error.response?.data?.message || error.message), { variant: 'error' });
            console.error('hotel update error:', error);
        }
    }

    return (
        <>
            <div className="flex justify-between items-center">
                <p className="font-bold text-2xl">Edit Hotel</p>
                <Link
                    to={"/hotellist"}
                    className="bg-black text-white p-2 font-bold hover:bg-black/80 rounded-lg"
                >
                    Go to Hotel list
                </Link>
            </div>
            <form
                onSubmit={handleSubmit}
                className="border border-gray-200 rounded-2xl mt-10 p-5"
            >
                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-5">
                    <div>
                        <label className="text-gray-500">Hotel Name</label>
                        <br />
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            type="text"
                            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                        />
                    </div>
                    <div>
                        <label className="text-gray-500">description</label>
                        <br />
                        <input
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            type="text"
                            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                        />
                    </div>
                    <div className="mt-1">
                        <label className="text-gray-500">Price/day</label>
                        <br />
                        <input
                            name="priceperday"
                            value={formData.priceperday}
                            onChange={handleChange}
                            type="number"
                            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                        />
                    </div>
                    <div className="mt-1">
                        <label className="text-gray-500">state</label>
                        <br />
                        <input
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            type="text"
                            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                        />
                    </div>
                    <div className="mt-1">
                        <label className="text-gray-500">Location</label>
                        <br />
                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            type="text"
                            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                        />
                    </div>
                    <div>
                        <label className="text-gray-500">Environment</label>
                        <br />
                        <select name="environment" value={formData.environment} onChange={handleChange} className="w-full mt-2 p-2 border border-gray-300 rounded-sm outline-0 ">
                            <option>.</option>
                            <option>River</option>
                            <option>City center</option>
                            <option>Mountain</option>
                            <option>School</option>
                        </select>
                    </div>
                    <div className="mt-1">
                        <label className="text-gray-500">Building no.</label>
                        <input
                            name="building"
                            value={formData.building}
                            onChange={handleChange}
                            type="number"
                            min={1}
                            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                        />
                    </div>
                </div>
                <div className="mt-1">
                    <label className="text-gray-500">Note</label>
                    <textarea
                        name="note"
                        value={formData.note}
                        onChange={handleChange}
                        placeholder="any notes..."
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
                <div className="mt-1">
                    <label className="text-gray-500">Image</label>
                    <p className='text-gray-500 text-sm mt-2'>Current Images </p>
                    <div className='flex gap-3 mt-2'>
                        <div>
                            {/* First Image */}
                            {formData.oldImage?.length >= 1 && (
                                <img
                                    src={`${API}/uploads/${formData.oldImage[0]}`}
                                    alt={formData.name}
                                    className="rounded-md w-24 h-24 object-cover bg-center"
                                />
                            )}
                        </div>
                        <div>
                            {/* Second & Third Images */}
                            {formData.oldImage?.length >= 2 && (
                                <div className="grid grid-cols-2 gap-3">

                                    {/* Second Image */}
                                    <img
                                        src={`${API}/uploads/${formData.oldImage[1]}`}
                                        alt={formData.name}
                                        className="w-24 h-24 rounded-md object-cover bg-center"
                                    />

                                    {/* Third Image */}
                                    {formData.oldImage?.length >= 3 && (
                                        <img
                                            src={`${API}/uploads/${formData.oldImage[2]}`}
                                            alt={formData.name}
                                            className="w-24 h-24 rounded-md object-cover bg-center"
                                        />
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    {images && (
                        <div className='mt-3'>
                            <p className='text-sm text-gray-600'>New Image Selected</p>
                        </div>
                    )}
                    <input
                        name="image"
                        onChange={handleChange}
                        type="file"
                        multiple
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
                <div className="flex gap-3 mt-5">
                    <button className="bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm">
                        Edit Hotel
                    </button>
                    <button onClick={() => navigate('/hotellist')} className="bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm">
                        Cancel
                    </button>
                </div>
            </form>
        </>
    );
}

export default HotelEdit;
