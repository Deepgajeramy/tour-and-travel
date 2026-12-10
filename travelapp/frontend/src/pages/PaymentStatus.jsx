import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { API } from '../utils/api'

function PaymentStatus() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('verifying')
  const [message, setMessage] = useState('We are confirming your payment...')

  useEffect(() => {
    const orderId = searchParams.get('order_id') || searchParams.get('orderId')
    const token = localStorage.getItem('token')

    let cancelled = false
    let timer
    let attempts = 0

    if (!orderId || !token) {
      setStatus('failed')
      setMessage(!orderId ? 'Payment order ID was not found.' : 'Please log in to verify this payment.')
      return undefined
    }

    const verify = async () => {
      try {
        const response = await axios.get(`${API}/api/payment/verify/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const orderStatus = response.data?.data?.order_status?.toUpperCase()
        const paid = response.data?.paid || orderStatus === 'PAID'        

        if (paid) {
          setStatus('success');
          setMessage('Your booking has been confirmed successfully.')

        } else if (['EXPIRED', 'FAILED', 'CANCELLED', 'TERMINATED', 'TERMINATION_COMPLETED'].includes(orderStatus)) {
          setStatus('failed');
          setMessage(`Payment ${orderStatus.toLowerCase()}. Please try again.`)

        } else if (attempts < 5) {
          attempts += 1
          setStatus('verifying')
          setMessage('Your payment is still being confirmed...')
          timer = window.setTimeout(verify, 3000)

        } else {
          setStatus('failed')
          setMessage('Payment verification timed out. Please check your bookings before trying again.')
        }
        
      } catch (error) {
        if (!cancelled) {
          setStatus('failed')
          setMessage(error.response?.data?.message || 'Unable to verify the payment.')
        }
      }
    }

    verify()
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [searchParams])

  const card = {
    success: {
      icon: '✓',
      title: 'Payment Successful',
      color: 'text-green-600',
      border: 'border-green-200',
      background: 'bg-green-50',
    },
    failed: {
      icon: 'x',
      title: 'Payment Failed',
      color: 'text-red-600',
      border: 'border-red-200',
      background: 'bg-red-50',
    },
    verifying: {
      icon: '...',
      title: 'Verifying Payment',
      color: 'text-amber-600',
      border: 'border-amber-200',
      background: 'bg-amber-50',
    },
  }[status]

  return (
    <main className="min-h-[60vh] bg-gray-50 px-4 py-16">
      <div className={`mx-auto mt-20 max-w-md rounded-2xl border ${card.border} ${card.background} p-5 sm:p-8 text-center shadow-sm`}>
        <div className={`mx-auto flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-white text-4xl md:text-5xl font-bold ${card.color}`}>
          {card.icon}
        </div>
        <h1 className={`mt-6 text-xl md:text-2xl font-bold ${card.color}`}>{card.title}</h1>
        <p className="mt-3 text-gray-600">{message}</p>
        {status !== 'verifying' && (
          <Link to="/profile" className="mt-7 inline-block rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white hover:bg-amber-600">
            View My Bookings
          </Link>
        )}
      </div>
    </main>
  )
}

export default PaymentStatus;