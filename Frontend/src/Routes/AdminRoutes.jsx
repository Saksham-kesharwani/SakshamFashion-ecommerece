import React from 'react'
import { Route } from 'react-router-dom'
import AdminLayout from '../Layouts/AdminLayout'
import ProtectedRoute from '../components/ui/ProtectedRoute'
import AdminDashboard from '../pages/Admin/Dashboard/AdminDashboard'
import AdminProducts from '../pages/Admin/Products/AdminProducts'
import AdminBanners from '../pages/Admin/Banners/AdminBanners'
import AdminOrders from '../pages/Admin/Orders/AdminOrders'
import AdminCustomers from '../pages/Admin/Customers/AdminCustomers'
import AdminCategories from '../pages/Admin/Categories/AdminCategories'
import AdminAnalytics from '../pages/Admin/Analytics/AdminAnalytics'
import AdminSettings from '../pages/Admin/Settings/AdminSettings'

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
