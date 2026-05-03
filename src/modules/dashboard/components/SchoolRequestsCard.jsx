import React from 'react';
import { AppButton } from '../../../shared/components/ui/AppButton';

export const SchoolRequestCard = ({ request, onAccept, onReject }) => {
  return (
    <div className='p-5 border border-border rounded-card bg-surface hover:shadow-md transition-all duration-200'>
      <div className='flex flex-col md:flex-row md:justify-between md:items-center gap-4'>
        
        <div className='space-y-1 flex-1'>
          <div className='flex items-center gap-3 mb-1'>
            <h3 className='font-semibold text-lg text-slate-900'>
              {request.schoolName}
            </h3>
            <span className='text-xs px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-700 font-medium uppercase tracking-wider'>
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

        <div className='flex items-center gap-3 w-full md:w-auto shrink-0 mt-2 md:mt-0'>
          <AppButton
            text='Accept'
            onClick={() => onAccept(request.id)}
            className="flex-1 md:flex-none !w-auto bg-emerald-600 hover:bg-emerald-700"
          />
          <AppButton
            text="Reject"
            onClick={() => onReject(request.id)}
            className="flex-1 md:flex-none !w-auto bg-rose-600 hover:bg-rose-700"
          />
        </div>
        
      </div>
    </div>
  );
};