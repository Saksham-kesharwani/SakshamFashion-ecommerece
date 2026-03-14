import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaShoppingBag, FaTruck } from 'react-icons/fa';
import styles from './OrderSuccess.module.css';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    // Try to get order ID from location state
    if (location.state && location.state.orderId) {
      setOrderId(location.state.orderId);
    }
  }, [location]);

  return (
    <div className={styles.successContainer}>
      <div className={styles.successCard}>
        <div className={styles.iconWrapper}>
          <FaCheckCircle className={styles.successIcon} />
        </div>
        
        <h1 className={styles.title}>Thank You For Your Purchase!</h1>
        <p className={styles.subtitle}>
          Your order has been placed successfully. We'll send you an email confirmation with order details and tracking info shortly.
        </p>

        {orderId && (
          <div className={styles.orderIdBox}>
            <span className={styles.orderLabel}>Order ID:</span>
            <span className={styles.orderValue}>{orderId}</span>
          </div>
        )}

        <div className={styles.actionButtons}>
          <Link to="/orders" className={styles.trackBtn}>
            <FaTruck /> Track Your Order
          </Link>
          <Link to="/products" className={styles.shopBtn}>
            <FaShoppingBag /> Continue Shopping
          </Link>
        </div>

        <div className={styles.supportInfo}>
          <p>Need help? <Link to="/contact">Contact Support</Link></p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
