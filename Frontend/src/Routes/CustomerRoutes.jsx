import React, { lazy } from 'react'
import { Route } from 'react-router-dom'
import Layout from '../Layouts/Layout'
import ProtectedRoute from '../components/ui/ProtectedRoute'
import { CartProvider } from '../Context/CartContext'

// Lazy load components
const Home = lazy(() => import('../pages/Customer/Home/Home'))
const About = lazy(() => import('../pages/Customer/About/About'))
const Contact = lazy(() => import('../pages/Customer/Contact/Contact'))
const Cart = lazy(() => import('../pages/Customer/Cart/Cart'))
const UserAuth = lazy(() => import('../pages/Customer/UserAuth/UserAuth'))
const UserAccount = lazy(() => import('../pages/Customer/UserAccount/UserAccount'))
const ShippingPolicy = lazy(() => import('../pages/Customer/PrivacyPages/ShippingPolicy'))
const ReturnExchange = lazy(() => import('../pages/Customer/PrivacyPages/ReturnExchange'))
const RefundPolicy = lazy(() => import('../pages/Customer/PrivacyPages/RefundPolicy'))
const SizeGuide = lazy(() => import('../pages/Customer/PrivacyPages/SizeGuide'))
const TermsAndConditions = lazy(() => import('../pages/Customer/PrivacyPages/TermsAndConditions'))
const PrivacyPolicy = lazy(() => import('../pages/Customer/PrivacyPages/PrivacyPolicy'))
const FAQs = lazy(() => import('../pages/Customer/FAQs/FAQs'))
const ProductDetails = lazy(() => import('../pages/Customer/ProductDetails/ProductDetails'))
const Checkout = lazy(() => import('../pages/Customer/Checkout/Checkout'))
const OrderSuccess = lazy(() => import('../pages/Customer/OrderSuccess/OrderSuccess'))
const OrderDetails = lazy(() => import('../pages/Customer/OrderDetails/OrderDetails'))
const OrderTracking = lazy(() => import('../pages/Customer/OrderTracking/OrderTracking'))
const Search = lazy(() => import('../pages/Customer/Search/Search'))
const NotFound = lazy(() => import('../pages/Customer/NotFound/NotFound'))

export const customerRoutes = (
  <Route element={<CartProvider><Layout /></CartProvider>}>
    <Route path="/" element={<Home />} />
    <Route path="/search" element={<Search />} />
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/login" element={<UserAuth />} />
    <Route path="/shipping-policy" element={<ShippingPolicy />} />
    <Route path="/return-exchange" element={<ReturnExchange />} />
    <Route path="/refund-policy" element={<RefundPolicy />} />
    <Route path="/size-guide" element={<SizeGuide />} />
    <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/faqs" element={<FAQs />} />
    <Route path="/cart" element={<Cart />} />

    {/* Protected customer routes */}
    <Route element={<ProtectedRoute />}>
      <Route path="/account" element={<UserAccount />} />
      <Route path="/orders" element={<UserAccount />} />
      <Route path="/security" element={<UserAccount />} />
      <Route path="/addresses" element={<UserAccount />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-success" element={<OrderSuccess />} />
      <Route path="/order/:id" element={<OrderDetails />} />
      <Route path="/track-order/:id?" element={<OrderTracking />} />
    </Route>

    {/* 404 Route - must be last */}
    <Route path="*" element={<NotFound />} />
  </Route>
)
