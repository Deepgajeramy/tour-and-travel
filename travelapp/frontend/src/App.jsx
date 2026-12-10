import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './component/Header'
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Destination from './pages/Destination'
import Hotel from './pages/Hotel'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Footer from './component/Footer'
import Register from './pages/Register'
import Login from './pages/Login'
import HotelDetail from './pages/HotelDetail'
import PackageDetail from './pages/PackageDetail'
import BlogDetail from './pages/BlogDetail'
import { AuthProvider } from './utils/AuthContext'
import { AuthRoutes } from './component/AuthRoutes'
import Profile from './pages/Profile'
import Refund from './pages/Refund'
import PrivacyAndPolicy from './pages/PrivacyAndPolicy'
import Forgot from './pages/Forgot'
import ResetPassword from './pages/ResetPassword'
import PaymentStatus from './pages/paymentStatus'

function App() {

  return (
    <>
      <AuthProvider>
        <BrowserRouter>
  
          <Header />
          
          <Routes>
            
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/destination' element={<Destination />} />
            <Route path='/hotel' element={<Hotel />} />
            <Route path='/blog' element={<Blog />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/register' element={<Register />} />
            <Route path='/hotel/:id' element={<HotelDetail />} />
            <Route path='/destination/:id' element={<PackageDetail />} />
            <Route path='/blog/:id' element={<BlogDetail />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/refundpolicy' element={<Refund />} />
            <Route path='/privacyandpolicy' element={<PrivacyAndPolicy />} />
            <Route path='/login' element={<Login />} />
            <Route path='/forgot-password' element={<Forgot />} />
            <Route path='/forgot' element={<Forgot />} />
            <Route path='/reset-password/:token' element={<ResetPassword />} />
            <Route path='/payment-status' element={<PaymentStatus />} />

            {/* Admin only routes */}
            <Route path='/destination' element={<Destination />} />
            <Route path='/hotel' element={<Hotel />} />
            <Route path='/blog' element={<Blog />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App