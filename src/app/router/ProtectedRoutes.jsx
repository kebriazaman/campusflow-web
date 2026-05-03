import React from 'react';
import { Navigate } from "react-router-dom";
import { isAuthenticated } from '../../modules/auth/services/auth.service';

export const ProtectedRoute = ({children}) => {
    const isLoggedIn = isAuthenticated();
    if (!isLoggedIn) {
        return <Navigate to='/login' replace/>
    }

    return children;

}