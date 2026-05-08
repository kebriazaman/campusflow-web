import React from 'react';
import { AppButton } from './AppButton';

export const ErrorState = ({
    title = 'Something went wrong',
    message = 'We were unable to load the data.',
    onRetry,
}) => {

    return (

        <div className='flex items-center justify-center min-h-[400px] px-4'>

            <div className='bg-surface border border-border rounded-card shadow-sm p-8 max-w-md w-full text-center'>

                <div className='flex justify-center mb-6'>

                    <div className='w-24 h-24 rounded-full bg-danger-100 flex items-center justify-center'>

                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            className='w-12 h-12 text-danger-700'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
                            />
                        </svg>

                    </div>

                </div>

                <h2 className='text-2xl font-bold mb-2'>
                    {title}
                </h2>

                <p className='text-sm leading-relaxed mb-6 text-slate-500'>
                    {message}
                </p>

                <AppButton
                    onClick={onRetry}
                    text='Retry'
                />

            </div>

        </div>
    );
};