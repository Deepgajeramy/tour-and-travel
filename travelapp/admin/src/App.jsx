import './App.css'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout'
import Dashboard from './pages/Dashboard'
import AddPackage from './pages/AddPackage'
import Userlist from './pages/Userlist'
import Hotelist from './pages/Hotelist'
import AddHotel from './pages/AddHotel'
import Packagelist from './pages/Packagelist'
import Addblog from './pages/Addblog'
import Bloglist from './pages/Bloglist'
import PackageEdit from './pages/PackageEdit'
import HotelEdit from './pages/HotelEdit'
import BlogEdit from './pages/BlogEdit'
import Login from './pages/Login'
import InquiryEdit from './pages/InquiryEdit'
import BookingList from './pages/BookingList'
import ProtectedRoute from './component/ProtectedRoute'
import InquiryList from './pages/InquiryList'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes >
          <Route path='/login' element={<Login/>} />
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path='/' element={<Dashboard />} />
              <Route path='/addpackage' element={<AddPackage />} />
              <Route path='/packagelist' element={<Packagelist />} />
              <Route path='/userlist' element={<Userlist />} />
              <Route path='/addhotel' element={<AddHotel />} />
              <Route path='/hotellist' element={<Hotelist />} />
              <Route path='/addblog' element={<Addblog />} />
              <Route path='/bloglist' element={<Bloglist />} />
              <Route path='/packageedit/:id' element={<PackageEdit />} />
              <Route path='/hoteledit/:id' element={<HotelEdit />} />
              <Route path='/blogedit/:id' element={<BlogEdit />} />
              <Route path='/inquirylist' element={<InquiryList/>} />
              <Route path='/inquiryedit/:id' element={<InquiryEdit />} />
              <Route path='/bookinglist' element={<BookingList />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;

