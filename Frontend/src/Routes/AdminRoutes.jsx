import React, { lazy } from 'react'
import { Route } from 'react-router-dom'
import AdminLayout from '../Layouts/AdminLayout'
import ProtectedRoute from '../components/ui/ProtectedRoute'

const AdminDashboard = lazy(() => import('../pages/Admin/Dashboard/AdminDashboard.jsx'))
const AdminProducts = lazy(() => import('../pages/Admin/Products/AdminProducts.jsx'))
const AdminBanners = lazy(() => import('../pages/Admin/Banners/AdminBanners.jsx'))
const AdminOrders = lazy(() => import('../pages/Admin/Orders/AdminOrders.jsx'))
const AdminCustomers = lazy(() => import('../pages/Admin/Customers/AdminCustomers.jsx'))
const AdminAnalytics = lazy(() => import('../pages/Admin/Analytics/AdminAnalytics.jsx'))
const AdminSettings = lazy(() => import('../pages/Admin/Settings/AdminSettings.jsx'))

export const adminRoutes = (
  <Route path="/admin" element={<ProtectedRoute adminOnly={true} />}>
    <Route element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      <Route path="products" element={<AdminProducts />} />
      <Route path="banners" element={<AdminBanners />} />
      <Route path="orders" element={<AdminOrders />} />
      <Route path="customers" element={<AdminCustomers />} />
      <Route path="analytics" element={<AdminAnalytics />} />
      <Route path="settings" element={<AdminSettings />} />
    </Route>
  </Route>
)
