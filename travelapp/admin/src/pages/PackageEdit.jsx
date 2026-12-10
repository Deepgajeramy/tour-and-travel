import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { API } from '../utils/api'
import { useSnackbar } from 'notistack';

function PackageEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [images, setImages] = useState([])
    const { enqueueSnackbar } = useSnackbar();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        location: "",
        environment: "",
        startdate: String(''),
        enddate: String(''),
        totaldays: '',
        totalnight: '',
        maxGroupSize: '',
        priceperperson: '',
        priceperday: '',
        existingImage: null
    });

    // Fetch product data
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`${API}/api/package/${id}`)
                    .then((res) => res.data.data)
                    .then((final) => {
                        setFormData({
                            name: final.name,
                            description: final.description,
                            location: final.location,
                            environment: final.environment,
                            startdate: final.startdate,
                            enddate: final.enddate,
                            maxGroupSize: final.maxGroupSize,
                            totaldays: final.totaldays,
                            totalnight: final.totalnight,
                            priceperperson: final.priceperperson,
                            priceperday: final.priceperday,
                            existingImage: final.images
                        });
                    })
            } catch (error) {
                enqueueSnackbar('Error fetching package: ' + (error.response?.data?.message || error.message), { variant: 'error' });
                navigate('/packagelist')
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;

        if (type === 'file') {
            setImages(Array.from(files))
        } else {
            setFormData({
                ...formData,
                [name]: value
            })
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {

            // Validate form data
            if (!formData.name
                || !formData.description
                || !formData.location
                || !formData.environment
                || !formData.startdate
                || !formData.enddate
                || !formData.totaldays
                || !formData.totalnight
                || !formData.maxGroupSize
                || !formData.priceperperson
                || !formData.priceperday

            ) {
        enqueueSnackbar('Please fill all fields', { variant: 'warning' });
        return;
    }

    const payload = new FormData();
    Object.keys(formData).forEach((key) => {
        payload.append(key, formData[key]);
    })

    images.forEach((image) => {
        payload.append("images", image);
    });

    const response = await axios.put(`${API}/api/package/${id}`, payload);

    if (response.status === 200) {
        enqueueSnackbar('Package Updated Successfully', { variant: 'success' });
        navigate('/packagelist');
    }
} catch (error) {
    enqueueSnackbar('Error updating package: ' + (error.response?.data?.message || error.message), { variant: 'error' });
    console.error('Package update error:', error);
}
    }

return (
    <div>
        <div className="flex justify-between items-center">
            <p className="font-bold text-2xl">Edit Package</p>
            <Link
                to={"/packagelist"}
                className="bg-black text-white p-2 font-bold hover:bg-black/80 rounded-lg"
            >
                Go to package list
            </Link>
        </div>
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl mt-10 p-5">
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                    <label className="text-gray-500">Package Name</label>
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
                <div>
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
                    <label className="text-gray-500">maxGroupSize</label>
                    <br />
                    <input
                        name="maxGroupSize"
                        value={formData.maxGroupSize}
                        onChange={handleChange}
                        type="number"
                        min={1}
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
                <div>
                    <label className="text-gray-500">Start Date</label>
                    <br />
                    <input
                        name="startdate"
                        value={formData.startdate}
                        onChange={handleChange}
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
                <div>
                    <label className="text-gray-500">End Date</label>
                    <br />
                    <input
                        name="enddate"
                        value={formData.enddate}
                        onChange={handleChange}
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
                <div>
                    <label className="text-gray-500">Total Days</label>
                    <br />
                    <input
                        name="totaldays"
                        value={formData.totaldays}
                        onChange={handleChange}
                        type="number"
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
                <div>
                    <label className="text-gray-500">Total Night</label>
                    <input
                        name="totalnight"
                        value={formData.totalnight}
                        onChange={handleChange}
                        type="number"
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
                <div>
                    <label className="text-gray-500">Price/person</label>
                    <input
                        name="priceperperson"
                        value={formData.priceperperson}
                        onChange={handleChange}
                        type="number"
                        min={200}
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
                <div>
                    <label className="text-gray-500">Price/day</label>
                    <input
                        name="priceperday"
                        value={formData.priceperday}
                        onChange={handleChange}
                        type="number"
                        min={500}
                        className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
                    />
                </div>
            </div>
            <div className="mt-4">
                <label className="text-gray-500">Images</label>
                <p className='text-gray-500 text-sm mt-2'>Current Images </p>
                <div className='flex gap-3 mt-2'>
                    <div>
                        {/* First Image */}
                        {formData.existingImage?.length >= 1 && (
                            <img
                                src={`${API}/uploads/${formData.existingImage[0]}`}
                                alt={formData.name}
                                className="rounded-md w-24 h-24 object-cover bg-center"
                            />
                        )}
                    </div>
                    <div>
                        {/* Second & Third Images */}
                        {formData.existingImage?.length >= 2 && (
                            <div className="grid grid-cols-2 gap-3">

                                {/* Second Image */}
                                <img
                                    src={`${API}/uploads/${formData.existingImage[1]}`}
                                    alt={formData.name}
                                    className="w-24 h-24 rounded-md object-cover bg-center"
                                />

                                {/* Third Image */}
                                {formData.existingImage?.length >= 3 && (
                                    <img
                                        src={`${API}/uploads/${formData.existingImage[2]}`}
                                        alt={formData.name}
                                        className="w-24 h-24 rounded-md object-cover bg-center"
                                    />
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <div className='mt-2'>
                    {formData.existingImage && images && (
                        <div>
                            <p className='text-sm text-gray-600'>New Image Selected</p>
                        </div>
                    )}
                </div>
                <input
                    name="images"
                    onChange={handleChange}
                    type="file"
                    multiple
                    className="w-full mt-4 p-2 border border-gray-300 rounded-sm"
                />
            </div>
            <div className="flex gap-3 mt-5">
                <button className="bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm">
                    Edit Package
                </button>
                <button onClick={() => navigate('/packagelist')} className="bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm">
                    Cancel
                </button>
            </div>
        </form>
    </div>
)
}

export default PackageEdit