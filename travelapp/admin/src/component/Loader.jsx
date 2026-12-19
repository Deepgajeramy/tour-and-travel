import React from 'react';

function Loader() {
  return (
    <div className="flex min-h-40 items-center justify-center" role="status" aria-label="Loading">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500" />
    </div>
  );
}

export default Loader;
