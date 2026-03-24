import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes } from 'react-router-dom'
import { AuthProvider } from './Context/AuthContext'
import { NotificationProvider } from './Context/NotificationContext'
import { HelmetProvider } from 'react-helmet-async'
import ScrollToTop from './components/ui/ScrollToTop'
import { customerRoutes } from './Routes/CustomerRoutes'
import { adminRoutes } from './Routes/AdminRoutes'
import ToastProvider from "./components/ui/ToastProvider";

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <NotificationProvider>
          <Router>
            <ToastProvider />
            <ScrollToTop />
            <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '1.2rem', color: '#666', background: '#f9f9f9' }}>Loading Saksham Fashion...</div>}>
              <Routes>
                {adminRoutes}
                {customerRoutes}
              </Routes>
            </Suspense>
          </Router>
        </NotificationProvider>
      </AuthProvider>
    </HelmetProvider>
  )
}

export default App