import React from 'react'
import AppRouter from './router/router'
import { Toaster } from 'react-hot-toast'

export const App = () => {
  return <>
  <Toaster position='top-right' />
  <AppRouter/>
  </>
}


