import { LuNotebookText } from "react-icons/lu";
import { NavLink ,Link } from 'react-router-dom';
import { LuPackagePlus } from "react-icons/lu";
import { RiHotelLine } from "react-icons/ri";
import { LuLayoutDashboard } from "react-icons/lu";
import { useData } from '../context/DataContext';

function Sidebar({ onNavigate = () => {} }) {
const {logoutUser} = useData();
  const side = [
    {
      title: "Dashboard",
      link: "/",
      icon: <LuLayoutDashboard />
    },
    {
      title: "Package",
      link: "/addpackage",
      icon: <LuPackagePlus />,

    },
    {
      title: "Hotel",
      link: "/addhotel",
      icon: <RiHotelLine />,
    },
    {
      title: "Blog",
      link: "/addblog",
      icon: <LuNotebookText />
    },
    {
      title: "User List",
      link: "/userlist",
      icon: <LuNotebookText />
    },
    {
      title: "Inquiry List",
      link: "/inquirylist",
      icon: <LuNotebookText />
    },
    {
      title: "Booking List",
      link: "/bookinglist",
      icon: <LuNotebookText />
    },
  ];

  return (
    <>
      <div className='bg-white min-h-screen'>

        <div className='px-4 py-4'>
          <p className='font-bold text-2xl'>pecific</p>
          <p className='font-bold text-amber-500 text-lg'>
            Tour Agency
          </p>
        </div>
        <div className='flex border flex-col justify-between border-t border-dashed border-gray-300 h-151 text-gray-500 px-3 py-5'>
          <div>
            {side.map((data, i) => (
              <div key={i}>
                <NavLink
                  to={data.link}
                  onClick={onNavigate}
                  className='flex p-3 rounded hover:bg-gray-100 gap-2 items-center'
                >
                  {data.icon}
                  {data.title}
                </NavLink>
              </div>
            ))
            }
          </div>
          <div className='flex'>
            <Link onClick={() => { onNavigate(); logoutUser(); }} className='border px-3 py-1 border-red-500 w-full bg-red-200/50 text-red-500 hover:bg-red-50 rounded-sm mb-5'>Logout</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
