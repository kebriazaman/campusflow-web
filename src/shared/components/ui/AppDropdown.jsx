

import React from 'react'

export const AppDropdown = ({
    options = [],
    value,
    onChange,
    placeholder = 'Select option',
    className = ''
}) => {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`
        w-full
        px-4 py-2.5
        bg-surface
        border border-border
        rounded-btn
        text-sm text-slate-700
        outline-none
        transition-all duration-200
        focus:border-brand-500
        focus:ring-2 focus:ring-brand-100
        cursor-pointer
        ${className}
      `}
        >
            <option value='' disabled>{placeholder}</option>
            {options.map((item, index) => (
                <option
                    key={index}
                    value={item.value}
                >
                    {item.label}
                </option>
            ))}
        </select>
    )
}
