

import React from 'react'

export const RoundedButton = ({ text, onClick, variant = 'primary', isLoading = false }) => {

    console.log(variant);

    const variants = {
        primary: 'bg-brand-600 hover:bg-brand-700 text-white',
        danger: 'bg-rose-600 hover:bg-rose-700 text-white',
        secondary: 'bg-slate-200 hover:bg-slate-300 text-slate-800',
    };

    return (
        <button
            type='button'
            onClick={onClick}
            disabled={isLoading}
            className={`
                px-4 py-2 rounded-full text-sm font-medium transition
                disabled:opacity-60 disabled:cursor-not-allowed
                flex items-center justify-center min-w-[90px]
                ${variants[variant]}
            `}
        >
            {isLoading ? (
                <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
            ) : (text)}

        </button>
    );
}
