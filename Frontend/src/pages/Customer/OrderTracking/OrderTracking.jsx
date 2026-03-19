import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FaSearch, FaTruck, FaBoxOpen, FaCheckCircle, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { useAuth } from '../../../hooks/useAuth';
import axiosClient from '../../../api/axiosClient';
import styles from './OrderTracking.module.css';

const OrderTracking = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [orderId, setOrderId] = useState(id || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id && (user?.email || email)) {
      handleTrack(null, id, user?.email || email);
    }
  }, [id, user]);

  const handleTrack = async (e, oid, uemail) => {
    if (e) e.preventDefault();
    const searchId = oid || orderId;
    const searchEmail = uemail || email;

    if (!searchId || !searchEmail) {
      setError('Please enter both Order ID and Email');
      return;
    }

    setLoading(true);
    setError('');
    setOrderData(null);

    try {
      const response = await axiosClient.get(`/orders/track?orderId=${searchId}&email=${searchEmail}`);
      setOrderData(response.data);
    } catch (err) {
      console.error(err);
      setError('Order not found or tracking details not available. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return <FaCheckCircle className={styles.statusIconDelivered} />;
      case 'shipped': return <FaTruck className={styles.statusIconShipped} />;
      case 'processing': return <FaBoxOpen className={styles.statusIconProcessing} />;
      default: return <FaClock className={styles.statusIconDefault} />;
    }
  };

  return (
    <div className={styles.trackingContainer}>
      <div className={styles.header}>
        <h1>Track Your Order</h1>
        <p>Enter your details below to get real-time updates on your shipment.</p>
      </div>

      <div className={styles.card}>
        <form onSubmit={handleTrack} className={styles.trackForm}>
          <div className={styles.inputGroup}>
            <label>Order ID</label>
            <input
              type="text"
              placeholder="e.g. 65f123abc..."
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className={styles.trackBtn} disabled={loading}>
            {loading ? 'Searching...' : <><FaSearch /> Track Order</>}
          </button>
        </form>

        {error && <div className={styles.errorMessage}>{error}</div>}

        {orderData && (
          <div className={styles.resultSection}>
            <div className={styles.statusHeader}>
              <div className={styles.statusMain}>
                {getStatusIcon(orderData.status)}
                <div>
                  <h3>Order Status: {orderData.status}</h3>
                  <p>Order ID: {orderData._id}</p>
                </div>
              </div>
              <div className={styles.statusBadge}>{orderData.status}</div>
            </div>

            <div className={styles.trackingTimeline}>
              <div className={`${styles.timelineItem} ${styles.completed}`}>
                <div className={styles.timelinePoint}></div>
                <div className={styles.timelineContent}>
                  <h4>Order Placed</h4>
                  <p>{new Date(orderData.createdAt).toLocaleDateString()} - We have received your order.</p>
                </div>
              </div>
              <div className={`${styles.timelineItem} ${orderData.status !== 'Pending' ? styles.completed : ''}`}>
                <div className={styles.timelinePoint}></div>
                <div className={styles.timelineContent}>
                  <h4>Processing</h4>
                  <p>Your order is being prepared and packed.</p>
                </div>
              </div>
              <div className={`${styles.timelineItem} ${['Shipped', 'Delivered'].includes(orderData.status) ? styles.completed : ''}`}>
                <div className={styles.timelinePoint}></div>
                <div className={styles.timelineContent}>
                  <h4>Shipped</h4>
                  <p>Your package is on its way to you.</p>
                </div>
              </div>
            </div>

            <div className={styles.itemPreviewList}>
              <h4>Items in this Order</h4>
              {orderData.items.map((item, index) => (
                <div key={index} className={styles.itemBrief}>
                  <img src={item.image} alt={item.title} />
                  <div className={styles.itemDetails}>
                    <p className={styles.itemTitle}>{item.title}</p>
                    <p className={styles.itemMeta}>Qty: {item.quantity} | Size: {item.size}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.orderBrief}>
              <div className={styles.briefItem}>
                <FaMapMarkerAlt />
                <div>
                  <h5>Delivery Address</h5>
                  <p>{orderData.shippingAddress}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
