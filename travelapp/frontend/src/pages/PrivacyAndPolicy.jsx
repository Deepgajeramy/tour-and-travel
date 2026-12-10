import React from 'react';
import {
  FaLock,
  FaUserShield,
  FaCookieBite,
  FaShieldAlt,
  FaInfoCircle,
} from 'react-icons/fa';

function PrivacyAndPolicy() {
  const sections = [
    {
      title: 'Information We Collect',
      text: 'We collect your name, email, phone number, travel preferences, and booking details to provide a smooth experience and personalize your journey.',
      icon: <FaUserShield className="text-2xl text-amber-500" />,
    },
    {
      title: 'How We Use Your Data',
      text: 'Your information helps us process bookings, share travel updates, improve services, and respond to your queries quickly and securely.',
      icon: <FaInfoCircle className="text-2xl text-amber-500" />,
    },
    {
      title: 'Cookies & Tracking',
      text: 'We use cookies to remember your preferences, improve website performance, and offer a better browsing experience during your trip planning.',
      icon: <FaCookieBite className="text-2xl text-amber-500" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50 px-4 py-16 mt-20 sm:px-6 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)]">
          <div className="bg-slate-900 px-5 py-8 sm:px-8 md:py-10 md:px-10 lg:px-12 text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300">
              <FaShieldAlt /> Privacy & Policy
            </div>

            <h1 className="text-2xl max-[425px]:text-xl font-bold leading-tight md:text-4xl">
              Your privacy matters while you explore the world with us.
            </h1>

            <p className="mt-5 text-sm md:text-lg leading-7 text-slate-300">
              We are committed to protecting your personal information and ensuring your travel experience is secure, transparent, and trustworthy.
            </p>
          </div>

          <div className="grid gap-6 px-5 py-8 sm:px-8 md:grid-cols-2 md:px-10 md:py-10 lg:grid-cols-3 lg:px-12">
            {sections.map((section, index) => (
              <div key={index} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <div className="mb-4 inline-flex rounded-full bg-amber-100 p-3">{section.icon}</div>
                <h3 className="text-lg font-semibold text-slate-800">{section.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{section.text}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 bg-amber-50 px-5 py-6 sm:px-8 md:px-10 lg:px-12">
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-white p-5">
              <FaLock className="mt-1 text-amber-500" />
              <div>
                <h3 className="text-lg font-semibold text-slate-800">Data Protection</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  We use secure systems and trusted practices to protect your data from unauthorized access, misuse, or disclosure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrivacyAndPolicy;