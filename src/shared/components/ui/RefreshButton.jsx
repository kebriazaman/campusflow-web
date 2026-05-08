import React from 'react'

export const RefreshButton = ({ refetch, isLoading }) => {
    return (
        <button
            onClick={refetch}
            className='w-9 h-9 flex items-center justify-center rounded-full border border-border bg-surface hover:bg-background transition'
            title='Refresh'
        >
            <svg
                xmlns='http://www.w3.org/2000/svg'
                className={`w-5 h-5 text-slate-700 ${isLoading ? 'animate-spin' : ''}`}
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={2}
            >
                <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M4 4v5h.582M20 20v-5h-.581M5.7 19A9 9 0 0021 12h-4m-10 0a9 9 0 0115.3-7M3 12h4'
                />
            </svg>
        </button>

    )
}
