import React from 'react';
import {
  FaShieldAlt,
  FaUndoAlt,
  FaClock,
  FaHeadset,
  FaCheckCircle,
  FaExclamationTriangle,
} from 'react-icons/fa';

function Refund() {
  const refundPoints = [
    'Bookings canceled 7+ days before departure receive a full refund.',
    'Cancellations made 3-6 days before departure receive a 50% refund.',
    'Last-minute cancellations within 48 hours are non-refundable.',
  ];

  const quickInfo = [
    {
      icon: <FaUndoAlt className="text-2xl text-amber-500" />,
      title: 'Easy Cancellation',
      text: 'Cancel your trip easily from your dashboard or by contacting our support team.',
    },
    {
      icon: <FaClock className="text-2xl text-amber-500" />,
      title: 'Fast Processing',
      text: 'Most refunds are processed within 7 to 10 working days after approval.',
    },
    {
      icon: <FaHeadset className="text-2xl text-amber-500" />,
      title: '24/7 Support',
      text: 'Our travel experts are always available to guide you through the refund process.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-sky-50 px-4 py-16 mt-20 sm:px-6 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-4xl border border-amber-100 bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="bg-slate-900 px-5 py-8 sm:px-8 md:py-10 md:px-10 lg:px-12 text-white">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-500">
                <FaShieldAlt /> Refund Policy
              </div>

              <h1 className="text-2xl max-[425px]:text-xl font-bold leading-tight md:text-4xl">
                Travel with confidence, and enjoy a simple refund experience.
              </h1>

              <p className="mt-5 text-sm md:text-lg leading-7 text-slate-300">
                At our tour and travel company, we believe your journey should be flexible and stress-free. Our refund policy is designed to keep your plans protected while giving you a clear path to get your money back when needed.
              </p>

              <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                <div className="flex items-start gap-3">
                  <FaExclamationTriangle className="text-amber-400 text-3xl" />
                  <div>
                    <h3 className="font-semibold text-white mt-1">Important Note</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Refund eligibility may vary depending on hotel bookings, transport charges, and seasonal offers. Please review your package details before confirming cancellation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:px-12">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-amber-100 p-3 text-amber-600">
                  <FaCheckCircle className="text-xl" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
                    Quick Overview
                  </p>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-800">How refunds work</h2>
                </div>
              </div>

              <ul className="mt-7 space-y-4">
                {refundPoints.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="mt-0.5 rounded-full bg-amber-500/10 p-2 text-amber-600">
                      <FaCheckCircle />
                    </div>
                    <span className="text-sm leading-6 text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
                  Refund Timeline
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-800">
                  Refunds are usually completed within 7–10 working days after confirmation.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 border-t border-slate-200 bg-slate-50 px-5 py-8 sm:px-8 md:grid-cols-2 md:px-10 md:py-10 lg:grid-cols-3 lg:px-12">
            {quickInfo.map((item, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 inline-flex rounded-full bg-amber-100 p-3">{item.icon}</div>
                <h3 className="text-lg font-semibold text-slate-800">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Refund;