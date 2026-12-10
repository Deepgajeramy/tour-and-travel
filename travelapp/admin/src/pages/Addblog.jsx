import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../utils/api";
import { useSnackbar } from 'notistack';

function Addblog() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [images, setImages] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setImages(Array.from(files))
    } else {
      setForm({
        ...form,
        [name]: type === "file" ? files[0] : value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      if (
        !form.name ||
        !form.description ||
        !form.date ||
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
        payload.append('images', image)
      })

      const res = await axios.post(`${API}/api/blog/create`, payload, {
        headers: {
          "Content-type": "multipart/form-data",
        },
      });

      enqueueSnackbar("Blog created successfully", { variant: 'success' });
      console.log(res.data);
      navigate("/bloglist");
    } catch (error) {
      console.log(error.response?.data);
      enqueueSnackbar(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Server Error",
        { variant: 'error' }
      );
    }
  };

  return (
    <>
      <div>
        <div className="flex justify-between items-center">
          <p className="font-bold text-2xl">Add Blog</p>
          <Link
            to={"/bloglist"}
            className="bg-black text-white p-2 font-bold hover:bg-black/80 rounded-lg"
          >
            Go to blog list
          </Link>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-300 rounded-2xl mt-10 p-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500">Blog Name</label>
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
              <label className="text-gray-500">Create Date</label>
              <br />
              <input
                name="date"
                onChange={handleChange}
                type="date"
                min={new Date().toISOString().split('T')[0]}
                className="w-full mt-2 p-2 border border-gray-300 rounded-sm"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="text-gray-500">Image</label>
            <input
              name="images"
              onChange={handleChange}
              multiple={true}
              type="file"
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
              Add Blog
            </button>
            <button type="submit" className="bg-green-500 text-white px-4 py-1 hover:bg-green-700 rounded-sm">
              Cancel
            </button>
          </div>
        </form>
      </div >
    </>
  );
}

export default Addblog;
