import React, { useEffect, useState } from 'react'
import { MdOutlineContacts } from "react-icons/md";
import { FaRegBuilding } from "react-icons/fa";
import { RxActivityLog } from "react-icons/rx";
import { CiViewTable } from "react-icons/ci";
import { useSnackbar } from 'notistack';
import { API } from '../utils/api'
import axios from 'axios';
import { FaUserAlt } from "react-icons/fa";
import { FaCalendar } from "react-icons/fa";

function Dashboard() {
  const { enqueueSnackbar } = useSnackbar();
  const [metrics, setMetrics] = useState([]);

  const fetchMetrics = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await axios.get(
        `${API}/api/booking/metrics`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setMetrics(res.data.data)

    } catch (err) {
      enqueueSnackbar("error fetch data", { variant: 'error' })
      console.error('Error fetching admin statistics', err?.message);
      // } finally {
      //   setLoading(false);
      //   setIsRefreshing(false);
    }
  };
  useEffect(() => {
    fetchMetrics();
  }, [])
  console.log(metrics);

  const totalRevenue = metrics?.totalRevenue || 0;
  const totalUsers = metrics?.totalUsers || 0;
  const totalBookings = metrics?.totalBookings || 0;
  const totalHotels = metrics?.totalHotels || 0;

  const dashboard = [
    {
      title: "Total Users",
      value: totalUsers,
      des: "Registered users",
      icon: "👥",
      color: "text-green-600",
      iconBg: "bg-green-100",
      border: "border-l-4 border-green-500",
    },
    {
      title: "Bookings",
      value: totalBookings,
      des: "Total bookings",
      icon: "📅",
      color: "text-blue-600",
      iconBg: "bg-blue-100",
      border: "border-l-4 border-blue-500",
    },
    {
      title: "Hotels",
      value: totalHotels,
      des: "Available hotels",
      icon: "🏨",
      color: "text-orange-500",
      iconBg: "bg-orange-100",
      border: "border-l-4 border-orange-500",
    },
    {
      title: "Revenue",
      value: `₹ ${totalRevenue}`,
      des: "Confirmed bookings",
      icon: "💰",
      color: "text-purple-600",
      iconBg: "bg-purple-100",
      border: "border-l-4 border-purple-500",
    },
  ];

  return (

    <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4  gap-5 mt-5'>
      {dashboard.map((data, i) => (
        <div key={i}>
          <div className={`${data.bgcolor} ${data.border} h-40 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-lg border rounded-3xl p-4`}>
            <div className='flex justify-start items-center gap-5'>
              <p className={`${data.iconBg} rounded-full h-10 w-10 flex justify-center items-center text-xl pb-1`}>{data.icon}</p>
              <p>{data.title}</p>
            </div>
            <div className='flex flex-col'>
              <p className='font-bold text-3xl'>{data.value}</p>
              <p className={`${data.color} mt-3`}>{data.des}</p>
            </div>
          </div>
        </div>
      ))}
    </div>

  )
}

export default Dashboard