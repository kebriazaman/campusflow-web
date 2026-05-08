import React, { useState } from 'react';

import { useAuth } from '../../shared/hooks/use.auth';

import {
  acceptSchoolRequest,
  rejectSchoolRequest,
  fetchAllRequests,
} from './services/dashboardApi';

import { SchoolRequestCard } from './components/SchoolRequestsCard';

import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { AppButton } from '../../shared/components/ui/AppButton';
import { ErrorState } from '../../shared/components/ui/ErrorState';
import { RefreshButton } from '../../shared/components/ui/RefreshButton';

export const Dashboard = () => {

  const { user } = useAuth();

  const queryClient = useQueryClient();

  const [loadingState, setLoadingState] = useState({
    id: null,
    action: null,
  });


  const {
    data: requests = [],
    isLoading,
    refetch,
    error,
  } = useQuery({
    queryKey: ['school-requests'],
    queryFn: fetchAllRequests,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });


  const acceptMutation = useMutation({

    mutationFn: acceptSchoolRequest,

    onMutate: (requestId) => {

      setLoadingState({
        id: requestId,
        action: 'accept',
      });
    },

    onSuccess: (_, requestId) => {

      queryClient.setQueryData(
        ['school-requests'],
        (oldData) =>
          oldData.map((request) =>
            request.id === requestId
              ? { ...request, status: 'APPROVED' }
              : request
          )
      );
    },

    onError: (error) => {
      console.log(error);
    },

    onSettled: () => {

      setLoadingState({
        id: null,
        action: null,
      });
    },
  });


  const rejectMutation = useMutation({

    mutationFn: rejectSchoolRequest,

    onMutate: (requestId) => {

      setLoadingState({
        id: requestId,
        action: 'reject',
      });
    },

    onSuccess: (_, requestId) => {

      queryClient.setQueryData(
        ['school-requests'],
        (oldData) =>
          oldData.map((request) =>
            request.id === requestId
              ? { ...request, status: 'REJECTED' }
              : request
          )
      );
    },

    onError: (error) => {
      console.log(error);
    },

    onSettled: () => {

      setLoadingState({
        id: null,
        action: null,
      });
    },
  });


  if (error) {
    return (<ErrorState />);
  }

  return (

    <div className='p-2 space-y-6'>


      <div className='bg-surface rounded-card shadow-sm border border-border p-8'>

        <h1 className='text-3xl font-bold tracking-tight text-slate-900 mb-2'>
          Welcome back, {user?.name || 'User'}!
        </h1>

      </div>


      <div className='bg-white rounded-card shadow-sm border border-border p-6'>

        <div className='flex items-center justify-between mb-4'>

          <h2 className='text-xl font-semibold'>
            Pending School Requests
          </h2>

          <div className='flex items-center gap-2'>

            <RefreshButton refetch={refetch} isLoading={isLoading}/>

          </div>

        </div>

        {isLoading ? (

          <div className='flex justify-center py-10'>

            <div className='w-8 h-8 border-4 border-gray-300 border-t-brand-600 rounded-full animate-spin'></div>

          </div>

        ) : requests.length === 0 ? (

          <p className='text-gray-500'>
            No requests found
          </p>

        ) : (

          <div className='space-y-4'>

            {requests.map((request) => (

              <SchoolRequestCard
                key={request.id}
                request={request}
                onAccept={acceptMutation.mutate}
                onReject={rejectMutation.mutate}
                loadingState={loadingState}
              />

            ))}

          </div>
        )}

      </div>

    </div>
  );
};