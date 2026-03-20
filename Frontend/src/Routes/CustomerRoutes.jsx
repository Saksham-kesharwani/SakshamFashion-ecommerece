import React from 'react'
import { Route } from 'react-router-dom'
import Layout from '../Layouts/Layout'
import ProtectedRoute from '../components/ui/ProtectedRoute'
import Home from '../pages/Customer/Home/Home'
import About from '../pages/Customer/About/About'
import Contact from '../pages/Customer/Contact/Contact'
import Cart from '../pages/Customer/Cart/Cart'
import UserAuth from '../pages/Customer/UserAuth/UserAuth'
import UserAccount from '../pages/Customer/UserAccount/UserAccount'
import ShippingPolicy from '../pages/Customer/PrivacyPages/ShippingPolicy'
import ReturnExchange from '../pages/Customer/PrivacyPages/ReturnExchange'
import RefundPolicy from '../pages/Customer/PrivacyPages/RefundPolicy'
import SizeGuide from '../pages/Customer/PrivacyPages/SizeGuide'
import TermsAndConditions from '../pages/Customer/PrivacyPages/TermsAndConditions'
import PrivacyPolicy from '../pages/Customer/PrivacyPages/PrivacyPolicy'
import FAQs from '../pages/Customer/FAQs/FAQs'
import ProductDetails from '../pages/Customer/ProductDetails/ProductDetails'
import { CartProvider } from '../Context/CartContext'
import Checkout from '../pages/Customer/Checkout/Checkout'
import OrderSuccess from '../pages/Customer/OrderSuccess/OrderSuccess'
import OrderDetails from '../pages/Customer/OrderDetails/OrderDetails'
import OrderTracking from '../pages/Customer/OrderTracking/OrderTracking'
import Search from '../pages/Customer/Search/Search'
import NotFound from '../pages/Customer/NotFound/NotFound'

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
