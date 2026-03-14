import React from 'react'
import { Route } from 'react-router-dom'
import AdminLayout from '../Layouts/AdminLayout'
import ProtectedRoute from '../components/ui/ProtectedRoute'
import AdminDashboard from '../pages/Admin/Dashboard/AdminDashboard.jsx'
import AdminProducts from '../pages/Admin/Products/AdminProducts.jsx'
import AdminBanners from '../pages/Admin/Banners/AdminBanners.jsx'
import AdminOrders from '../pages/Admin/Orders/AdminOrders.jsx'
import AdminCustomers from '../pages/Admin/Customers/AdminCustomers.jsx'
import AdminCategories from '../pages/Admin/Categories/AdminCategories.jsx'
import AdminAnalytics from '../pages/Admin/Analytics/AdminAnalytics.jsx'
import AdminSettings from '../pages/Admin/Settings/AdminSettings.jsx'

export const adminRoutes = (
  <Route path="/admin" element={<ProtectedRoute />}>
    <Route element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      <Route path="products" element={<AdminProducts />} />
      <Route path="banners" element={<AdminBanners />} />
      <Route path="orders" element={<AdminOrders />} />
      <Route path="customers" element={<AdminCustomers />} />
      <Route path="categories" element={<AdminCategories />} />
      <Route path="analytics" element={<AdminAnalytics />} />
      <Route path="settings" element={<AdminSettings />} />
    </Route>
  </Route>
)
