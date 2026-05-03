import React, { useEffect, useState } from 'react';
import { useAuth } from '../../shared/hooks/use.auth';
import { fetchAllRequests } from './services/dashboardApi';
import { SchoolRequestCard } from './components/SchoolRequestsCard';

export const Dashboard = () => {

  const [requests, setRequests] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const data = await fetchAllRequests();
      setRequests(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='p-2 space-y-6'>

      {/* Welcome Section */}
      <div className='bg-surface rounded-card shadow-sm border border-border p-8'>
        <h1 className='text-3xl font-bold tracking-tight text-slate-900 mb-2'>
          Welcome back, {user?.name || 'User'}!
        </h1>
      </div>

      {/* Requests Section */}
      <div className='bg-white rounded-card shadow-sm border border-border p-6'>
        <h2 className='text-xl font-semibold mb-4'>
          Pending School Requests
        </h2>

        {isLoading ? (
          <div className='flex justify-center py-10'>
            <div className='w-8 h-8 border-4 border-gray-300 border-t-brand-600 rounded-full animate-spin'></div>
          </div>
        ) : requests.length === 0 ? (
          <p className='text-gray-500'>No requests found</p>
        ) : (
          <div className='space-y-4'>
            {requests.map((request) => (
              <SchoolRequestCard
                key={request.id}
                request={request}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};