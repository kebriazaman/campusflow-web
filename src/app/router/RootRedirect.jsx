import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../shared/hooks/use.auth';

export const RootRedirect = () => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
                <div className="w-12 h-12 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role === 'super_admin' || user.role === 'admin') {
        return <Navigate to="/campusflow/dashboard" replace />;
    } else if ( user.role === 'teacher') {
        return <Navigate to="/campusflow/classes" replace />;
    } else if ( user.role === 'student') {
        return <Navigate to='/campusflow/my-classes' replace/>
    }
};
