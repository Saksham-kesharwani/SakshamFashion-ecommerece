import React from 'react'
import { Route } from 'react-router-dom'
import Layout from '../Layouts/Layout'
import ProtectedRoute from '../components/ui/ProtectedRoute'
import Home from '../pages/Customer/Home'
import Products from '../pages/Customer/Products'
import About from '../pages/Customer/About'
import Contact from '../pages/Customer/Contact'
import Cart from '../pages/Customer/Cart'
import UserAuth from '../pages/Customer/UserAuth'
import UserAccount from '../pages/Customer/UserAccount'
import ShippingPolicy from '../pages/Customer/ShippingPolicy'
import ReturnExchange from '../pages/Customer/ReturnExchange'
import RefundPolicy from '../pages/Customer/RefundPolicy'
import SizeGuide from '../pages/Customer/SizeGuide'
import TermsAndConditions from '../pages/Customer/TermsAndConditions'
import PrivacyPolicy from '../pages/Customer/PrivacyPolicy'
import FAQs from '../pages/Customer/FAQs'
import ProductDetails from '../pages/Customer/ProductDetails'
import { CartProvider } from '../Context/CartContext'
import Checkout from '../pages/Customer/Checkout'
import OrderSuccess from '../pages/Customer/OrderSuccess'
import OrderTracking from '../pages/Customer/OrderTracking'
import NotFound from '../pages/Customer/NotFound'


export const customerRoutes = (
  <Route element={<CartProvider><Layout /></CartProvider>}>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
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
    </Route>

    <Route path="/track-order" element={<OrderTracking />} />
    
    {/* 404 Route - must be last */}
    <Route path="*" element={<NotFound />} />
  </Route>
)
