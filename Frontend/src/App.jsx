import { BrowserRouter as Router, Routes } from 'react-router-dom'
import { AuthProvider } from './Context/AuthContext'
import ScrollToTop from './components/ui/ScrollToTop'
import { customerRoutes } from './Routes/CustomerRoutes'
import { adminRoutes } from './Routes/AdminRoutes'
import ToastProvider from "./components/ui/ToastProvider";

function App() {
  return (
    <AuthProvider>
      <Router>
        <ToastProvider />
        <ScrollToTop />
        <Routes>
          {adminRoutes}
          {customerRoutes}
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App