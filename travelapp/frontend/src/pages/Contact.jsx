import React, { useState } from 'react'
import natural from '../assets/images/natural.avif'
import { contact } from './API/Api'
import river from '../assets/images/river.jpg'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { API } from '../utils/api'
import { useSnackbar } from 'notistack';
import Quote from './Quote'

function Contact() {
    const { enqueueSnackbar } = useSnackbar();
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm({
            ...form,
            [name]: value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.post(`${API}/api/inquiry/create`, form)
            enqueueSnackbar('Inquiry has submited!!', { variant: 'success' } )
            setForm({ name: '', email: '', subject: '', message: '' })
        } catch (err) {
            console.error(err)
            enqueueSnackbar('server error', { variant: 'error' })
        }
    }

    return (
        <>
            <div className='h-100 sm:h-120 lg:h-140 bg-cover bg-bottom bg-fixed relative' style={{ backgroundImage: `url(${natural})` }}>
                <div className='absolute bg-black/30 h-full w-12/12 top-0 left-1/2 -translate-x-1/2'></div>
                <div className='absolute h-full w-full flex justify-center items-end py-30'>
                    <h1 className='font-bold text-white text-4xl max-[425px]:text-3xl md:text-5xl lg:text-6xl'>Contact</h1>
                </div>
            </div>

            <div className='w-full flex justify-center items-center py-12 md:py-20 bg-gray-50/30 select-none'>
                <div className='w-11/12 md:w-10/12'>
                    <div className='rounded-3xl border border-gray-100 shadow-md overflow-hidden bg-white p-2'>
                        <iframe
                            src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235014.29918790405!2d72.41493012913726!3d23.020158084541748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1780651291363!5m2!1sen!2sin'
                            className='w-full h-80 md:h-112 rounded-2xl'
                            style={{ border: 0 }}
                            allowFullScreen=''
                            loading='lazy'
                            referrerPolicy='no-referrer-when-downgrade'
                        ></iframe>
                    </div>

                    <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12 md:mt-16'>
                        <div className='lg:col-span-5 flex flex-col gap-6'>
                            <div>
                                <h2 className='text-2xl max-[425px]:text-xl md:text-3xl font-bold text-gray-800'>Get in Touch</h2>
                                <p className='text-gray-500 mt-2 text-sm md:text-base leading-relaxed'>
                                    We would love to hear from you! Our team is always ready to help you plan your perfect travel arrangements and destinations.
                                </p>
                            </div>
                            <div className='flex flex-col gap-4'>
                                {contact.map((data, i) => (
                                    <div
                                        key={i}
                                        className='bg-white rounded-2xl border border-gray-100/80 p-5 shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 group'
                                    >
                                        <div className='bg-amber-500/10 text-amber-600 rounded-2xl flex justify-center items-center w-12 h-12 sm:w-14 sm:h-14 shrink-0 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300'>
                                            <span className='text-xl md:text-2xl'>{data.logo}</span>
                                        </div>
                                        <div>
                                            <p className='text-gray-400 text-xs font-semibold uppercase tracking-wider'>{data.title}</p>
                                            <p className='text-gray-800 font-bold text-base mt-1 break-all'>{data.des}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <form onSubmit={handleSubmit} className='lg:col-span-7 p-4 sm:p-6 md:p-10 bg-white border border-gray-100 rounded-3xl shadow-md flex flex-col gap-4'>
                            <div>
                                <h2 className='text-2xl max-[425px]:text-xl md:text-3xl font-bold text-amber-500'>Send us a Message</h2>
                                <p className='text-gray-500 mt-1 text-sm'>Feel free to drop us a line with any inquiries or feedback.</p>
                            </div>

                                <>
                                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-2'>
                                        <div className='flex flex-col gap-1.5'>
                                            <label className='text-xs font-bold text-gray-600 uppercase tracking-wider'>Your Name</label>
                                            <input
                                                type='text'
                                                name='name'
                                                onChange={handleChange}
                                                value={form.name}
                                                placeholder='John Doe'
                                                className='border border-gray-200 outline-0 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-gray-50/50 rounded-xl w-full px-4 py-3 text-sm transition-all'
                                                required
                                            />
                                        </div>
                                        <div className='flex flex-col gap-1.5'>
                                            <label className='text-xs font-bold text-gray-600 uppercase tracking-wider'>Your Email</label>
                                            <input
                                                type='email'
                                                name='email'
                                                onChange={handleChange}
                                                value={form.email}
                                                placeholder='john@example.com'
                                                className='border border-gray-200 outline-0 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-gray-50/50 rounded-xl w-full px-4 py-3 text-sm transition-all'
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className='flex flex-col gap-1.5'>
                                        <label className='text-xs font-bold text-gray-600 uppercase tracking-wider'>Subject</label>
                                        <input
                                            type='text'
                                            name='subject'
                                            onChange={handleChange}
                                            value={form.subject}
                                            placeholder='How can we help you?'
                                            className='border border-gray-200 outline-0 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-gray-50/50 rounded-xl w-full px-4 py-3 text-sm transition-all'
                                            required
                                        />
                                    </div>

                                    <div className='flex flex-col gap-1.5'>
                                        <label className='text-xs font-bold text-gray-600 uppercase tracking-wider'>Message</label>
                                        <textarea
                                            name='message'
                                            onChange={handleChange}
                                            value={form.message}
                                            placeholder='Write your message here...'
                                            rows={4}
                                            className='border border-gray-200 outline-0 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 bg-gray-50/50 rounded-xl w-full px-4 py-3 text-sm transition-all resize-none'
                                            required
                                        />
                                    </div>

                                    <div className='mt-2'>
                                        <button
                                            className='bg-amber-500 hover:bg-amber-600 active:scale-98 text-white px-8 py-3.5 font-bold rounded-xl shadow-lg shadow-amber-500/10 duration-300 transition-all text-sm w-full md:w-auto cursor-pointer'
                                        >
                                            Send Message
                                        </button>
                                    </div>
                                </>
                        </form>
                    </div>

                    <Quote/>
                </div>
            </div>
        </>
    )
}

export default Contact