import React from 'react';


export const InputField = ({ id, label, type = "text", error, className = "", ...props }) => {

  return (
    <div className="w-full">
      
      {label && (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <input
        id={id}
        type={type}
        {...props} 
        className={`w-full rounded-btn border bg-surface px-4 py-3 outline-none transition-all duration-200
        focus:border-brand-500
        ${error ? "border-red-500 focus:border-red-500" : "border-border hover:border-gray-400"}
        ${className}`}
      />

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
