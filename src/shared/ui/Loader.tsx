import React from 'react';


const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100/70 backdrop-blur-sm">
      <div
        className="rounded-full border-4 border-gray-200 border-t-[var(--color-primary)] animate-spin"
        style={{ width: 40, height: 40 }}
      />
    </div>
  );
};

export default Loader;
