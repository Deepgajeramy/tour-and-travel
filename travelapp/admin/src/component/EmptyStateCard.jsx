import React from 'react';
import { HiOutlineInbox } from 'react-icons/hi2';
import { Link } from 'react-router-dom';

function EmptyStateCard({ title, message, actionLabel, actionLink }) {
  return (
    <div className="flex justify-center mt-10 px-4">
      <div className="max-w-md w-full rounded-3xl border border-dashed border-slate-300 bg-white/95 p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-600">
          <HiOutlineInbox className="h-8 w-8" />
        </div>
        <h2 className="mt-6 text-xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">{message}</p>
        {actionLabel && actionLink && (
          <Link
            to={actionLink}
            className="mt-6 inline-flex rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900"
          >
            {actionLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

export default EmptyStateCard;
