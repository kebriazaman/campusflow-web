
import React from 'react'
import { Navigate } from 'react-router-dom'

export const RootRedirect = () => {
    const isLoggedIn = false
    return !isLoggedIn ? <Navigate to='/app/home' replace /> : <Navigate to='/login' replace />
}
