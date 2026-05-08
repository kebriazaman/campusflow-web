import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/shared/styles/index.css'
import './services/interceptors.js';
import { App } from './app/App';
import { AuthProvider } from './shared/contexts/AuthContext.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient} >

      <AuthProvider>
        <App />
      </AuthProvider>

      <ReactQueryDevtools initialIsOpen={false}/>
    </QueryClientProvider>
  </StrictMode>,
)
