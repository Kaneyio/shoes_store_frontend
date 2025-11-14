import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes.tsx'
import AlertProvider from './providers/Alert/alertProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <AlertProvider>
    <AppRoutes />
  </AlertProvider>
)
