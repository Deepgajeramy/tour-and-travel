import axios from "axios";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../utils/api";
import { useState } from "react";
import { useSnackbar } from 'notistack';

function AddPackage() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState({
    name: "",
    description: "",
    location: "",
    environment: "",
    startdate: "",
    maxGroupSize: '',
    enddate: "",
    totaldays: "",
    totalnight: "",
    priceperperson: "",
    priceperday: "",
  });

  const handlSubmit = async (e) => {
    e.preventDefault();
    try {

      if (
        !form.name ||
        !form.description ||
        !form.location ||
        !form.environment ||
        !form.startdate ||
        !form.maxGroupSize ||
        !form.enddate ||
        !form.totaldays ||
        !form.totalnight ||
        !form.priceperperson ||
        !form.priceperday ||
        images.length === 0
      ) {
        enqueueSnackbar("Fill All Fields", { variant: 'warning' });
        return;
      }

      const payload = new FormData();
      Object.keys(form).forEach((key) => {
        payload.append(key, form[key]);
      });

      images.forEach((image) => {
        payload.append("images", image);
      });

      const res = await axios.post(`${API}/api/package/create`, payload, {
        headers:{
          "Content-Type" : "multipart/form-data"
        }
      });

      console.log(res.data);
      enqueueSnackbar("Package Created Successfully", { variant: 'success' });

      navigate("/packagelist");
    } catch (error) {
      console.log(error.response?.data?.message);

      enqueueSnackbar(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Server Error",
        { variant: 'error' }
      );
    }
  };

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
    <div>
      <div className="flex justify-between items-center">
        <p className="font-bold text-2xl">Add Package</p>
        <Link
          to={"/packagelist"}
          className="bg-black text-white bg hover:bg-black/80 p-2 font-bold rounded-lg"
        >
          + Go to package list
        </Link>
      </div>
      <form
        onSubmit={handlSubmit}
        className="bg-white border border-gray-300 rounded-2xl mt-10 p-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-500">Package Name</label>
            <br />
            <input
              name="name"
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
              onChange={handleChange}
              type="number"
              min={1}
              className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
            />
          </div>
          <div>
            <label className="text-gray-500">Location</label>
            <br />
            <input
              name="location"
              onChange={handleChange}
              type="text"
              className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
            />
          </div>
          <div>
            <label className="text-gray-500">Environment</label>
            <br />
            <select name="environment" onChange={handleChange} className="w-full mt-2 p-2 border border-gray-300 rounded-sm outline-0 ">
              <option value="">Select Environment</option>
              <option value="River">River</option>
              <option value="City center">City center</option>
              <option value="Mountain">Mountain</option>
              <option value="School">School</option>
            </select>
          </div>
          <div>
            <label className="text-gray-500">Start Date</label>
            <br />
            <input
              name="startdate"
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
              onChange={handleChange}
              type="number"
              min={0}
              className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
            />
          </div>
          <div>
            <label className="text-gray-500">Total Night</label>
            <input
              name="totalnight"
              onChange={handleChange}
              type="number"
              min={0}
              className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
            />
          </div>
          <div>
            <label className="text-gray-500">Price/person</label>
            <input
              name="priceperperson"
              onChange={handleChange}
              type="number"
              min={200}
              className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="text-gray-500">Price/day</label>
          <input
            name="priceperday"
            onChange={handleChange}
            type="number"
            min={500}
            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
          />
        </div>
        <div className="mt-4">
          <label className="text-gray-500">Images <span className='text-slate-500 text-sm'>(max. 3 image can select) </span></label>

          <input
            type="file"
            name="images"
            multiple={true}
            accept="image/*"
            onChange={handleChange}
            className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
          />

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
        </div>
        <div className="flex gap-3 mt-5">
          <button className="bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm">
            Add Package
          </button>
          <button className="bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddPackage;