import React from 'react';
import { useAuth } from '../../shared/hooks/use.auth';
import { Navigate } from 'react-router-dom';

export const RoleProtected = ({ children, allowedRoles }) => {

    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
                <div className="w-12 h-12 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <p className="mt-4 text-sm text-gray-500">Preparing your workspace...</p>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/campusflow/unauthorized" replace />;
    }

    return children;
};