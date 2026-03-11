import React from 'react'
import { Route } from 'react-router-dom'
import AdminLayout from '../Layouts/AdminLayout'
import ProtectedRoute from '../components/ui/ProtectedRoute'
import AdminDashboard from '../pages/Admin/AdminDashboard'
import AdminProducts from '../pages/Admin/AdminProducts'
import AdminBanners from '../pages/Admin/AdminBanners'
import AdminOrders from '../pages/Admin/AdminOrders'
import AdminCustomers from '../pages/Admin/AdminCustomers'
import AdminCategories from '../pages/Admin/AdminCategories'
import AdminAnalytics from '../pages/Admin/AdminAnalytics'
import AdminSettings from '../pages/Admin/AdminSettings'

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
