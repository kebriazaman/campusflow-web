import React from 'react';


export const InputField = ({ id, label, type = "text", error, className = "", ...props }) => {

  return (
    <div className="w-full">
      
      {label && (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        id={id}
        type={type}
        {...props} 
        className={`w-full rounded-xl border px-4 py-3 outline-none
        ${error ? "border-red-500" : "border-gray-300"}
        ${className}`}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
