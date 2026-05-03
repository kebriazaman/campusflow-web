import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/shared/styles/index.css'
import './services/interceptors.js';
import { App } from './app/App';
import { AuthProvider } from './shared/contexts/AuthContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App/>
    </AuthProvider>
  </StrictMode>,
)
