import React from 'react';
import { AppButton } from '../../../shared/components/ui/AppButton';
import { RoundedButton } from '../../../shared/components/ui/RoundedButton';
import { getStatusStyle } from '../services/dashboardService';

export const SchoolRequestCard = ({ request, onAccept, onReject, loadingState }) => {


    const isProcessed =
        request.status === 'APPROVED' ||
        request.status === 'REJECTED';

    return (
        <div className='p-5 border border-border rounded-card bg-surface hover:shadow-md transition-all duration-200'>
            <div className='flex flex-col md:flex-row md:justify-between md:items-center gap-4'>

                <div className='space-y-1 flex-1'>
                    <div className='flex items-center gap-3 mb-1'>
                        <h3 className='font-semibold text-lg text-slate-900'>
                            {request.schoolName}
                        </h3>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium uppercase tracking-wider ${getStatusStyle(request.status)}`}>
                            {request.status}
                        </span>
                    </div>

                    <p className='text-sm text-slate-500'>
                        {request.address}
                    </p>

                    <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mt-2 text-sm text-slate-600'>
                        <p>
                            <span className='font-medium text-slate-700'>Admin:</span> {request.adminName}
                        </p>
                        <p>
                            <span className='font-medium text-slate-700'>Email:</span> {request.email}
                        </p>
                    </div>
                </div>


                {!isProcessed && (
                    <div className='flex items-center gap-3 w-full md:w-auto shrink-0 mt-2 md:mt-0'>

                        <RoundedButton
                            text='Accept'
                            onClick={() => { onAccept(request.id) }}
                            isLoading={loadingState.id === request.id && loadingState.action === 'accept'}
                        />

                        <RoundedButton
                            text='Reject'
                            variant='danger'
                            onClick={() => { onReject(request.id) }}
                            isLoading={loadingState.id === request.id && loadingState.action === 'reject'}
                        />



                    </div>)}


            </div>
        </div>
    );
};