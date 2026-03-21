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
            <Routes>
              {adminRoutes}
              {customerRoutes}
            </Routes>
          </Router>
        </NotificationProvider>
      </AuthProvider>
    </HelmetProvider>
  )
}

export default App