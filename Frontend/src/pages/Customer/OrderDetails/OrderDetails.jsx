import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
    FiArrowLeft, 
    FiPackage, 
    FiTruck, 
    FiCheckCircle, 
    FiClock, 
    FiMapPin, 
    FiCreditCard, 
    FiDownload,
    FiAlertCircle
} from 'react-icons/fi';
import axiosClient from '../../../api/axiosClient';
import styles from './OrderDetails.module.css';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { toast } from 'react-toastify';

const OrderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                setLoading(true);
                const res = await axiosClient.get(`/orders/${id}`);
                setOrder(res.data);
                setError(null);
            } catch (err) {
                console.error("Error fetching order details:", err);
                setError("Could not find order. It may have been deleted or you don't have permission to view it.");
                toast.error("Failed to load order details");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchOrder();
    }, [id]);

    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
                <p>Loading order details...</p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className={styles.errorContainer}>
                <FiAlertCircle size={48} color="var(--admin-danger)" />
                <h2>Oops! Something went wrong</h2>
                <p>{error || "Order not found"}</p>
                <button onClick={() => navigate('/orders')} className={styles.backBtn}>
                    <FiArrowLeft /> Back to My Orders
                </button>
            </div>
        );
    }

    const getStatusIcon = (status) => {
        const s = status.toLowerCase();
        if (s.includes('order') || s.includes('place')) return <FiCheckCircle />;
        if (s.includes('process') || s.includes('pack')) return <FiClock />;
        if (s.includes('ship') || s.includes('transit') || s.includes('warehouse')) return <FiTruck />;
        if (s.includes('deliver')) return <FiCheckCircle />;
        if (s.includes('cancel')) return <FiAlertCircle />;
        return <FiPackage />;
    };

    const subtotal = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 99; // Standard shipping
    const total = order.total || order.totalAmount;
    
    return (
        <div className={styles.orderDetailsPage}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <button onClick={() => navigate('/orders')} className={styles.backLink}>
                        <FiArrowLeft /> Back to Orders
                    </button>
                    <div className={styles.headerMain}>
                        <div className={styles.titleInfo}>
                            <h1>Order {order.id}</h1>
                            <p className={styles.date}>Placed on {order.date}</p>
                        </div>
                        <div className={styles.headerActions}>
                            <button className={styles.invoiceBtn}>
                                <FiDownload /> Download Invoice
                            </button>
                            <StatusBadge status={order.status} size="large" />
                        </div>
                    </div>
                </div>

                <div className={styles.contentGrid}>
                    <div className={styles.mainCol}>
                        {/* Order Items */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3><FiPackage /> Items in this Order</h3>
                                <span>{order.items.length} Items</span>
                            </div>
                            <div className={styles.itemList}>
                                {order.items.map((item, index) => (
                                    <div 
                                        key={index} 
                                        className={styles.item}
                                        onClick={() => item.productId && navigate(`/product/${item.productId}`)}
                                        style={{ cursor: item.productId ? 'pointer' : 'default' }}
                                    >
                                        <div className={styles.itemImage}>
                                            <img src={item.image} alt={item.title} />
                                        </div>
                                        <div className={styles.itemInfo}>
                                            <h4>{item.title}</h4>
                                            <p className={styles.itemMeta}>Size: {item.size} | Qty: {item.quantity}</p>
                                            <p className={styles.unitPriceDisplay}>Unit Price: ₹{item.price?.toLocaleString()}</p>
                                        </div>
                                        <div className={styles.itemPrice}>
                                            ₹{(item.price * item.quantity).toLocaleString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Progress / Timeline */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3><FiTruck /> Shipping Progress</h3>
                                <Link to={`/track-order/${order._id || id}`} className={styles.trackLink}>
                                    Track Live Status
                                </Link>
                            </div>
                            <div className={styles.timeline}>
                                {order.statusUpdates && order.statusUpdates.length > 0 ? (
                                    order.statusUpdates.map((update, idx) => (
                                        <div key={idx} className={`${styles.timelineStep} ${styles.completed}`}>
                                            <div className={styles.stepIcon}>
                                                {getStatusIcon(update.status)}
                                            </div>
                                            <div className={styles.stepContent}>
                                                <div className={styles.stepHeader}>
                                                    <h4>{update.status}</h4>
                                                    <span className={styles.stepTime}>
                                                        {new Date(update.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                                <p>{update.message}</p>
                                                <span className={styles.stepDate}>
                                                    {new Date(update.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    // Fallback for old orders without statusUpdates
                                    <>
                                        <div className={`${styles.timelineStep} ${styles.completed}`}>
                                            <div className={styles.stepIcon}><FiCheckCircle /></div>
                                            <div className={styles.stepContent}>
                                                <h4>Order Placed</h4>
                                                <p>{order.date}</p>
                                            </div>
                                        </div>
                                        {order.status === 'Cancelled' ? (
                                            <div className={`${styles.timelineStep} ${styles.cancelled}`}>
                                                <div className={styles.stepIcon}><FiAlertCircle /></div>
                                                <div className={styles.stepContent}>
                                                    <h4>Cancelled</h4>
                                                    <p>This order has been cancelled.</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className={`${styles.timelineStep} ${['Processing', 'Shipped', 'Delivered'].includes(order.status) ? styles.completed : ''}`}>
                                                    <div className={styles.stepIcon}><FiClock /></div>
                                                    <div className={styles.stepContent}>
                                                        <h4>Processing</h4>
                                                        <p>Packed and ready for dispatch</p>
                                                    </div>
                                                </div>
                                                <div className={`${styles.timelineStep} ${['Shipped', 'Delivered'].includes(order.status) ? styles.completed : ''}`}>
                                                    <div className={styles.stepIcon}><FiTruck /></div>
                                                    <div className={styles.stepContent}>
                                                        <h4>Shipped</h4>
                                                        <p>On the way to your location</p>
                                                    </div>
                                                </div>
                                                <div className={`${styles.timelineStep} ${order.status === 'Delivered' ? styles.completed : ''}`}>
                                                    <div className={styles.stepIcon}><FiCheckCircle /></div>
                                                    <div className={styles.stepContent}>
                                                        <h4>Delivered</h4>
                                                        <p>Package received successfully</p>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={styles.sideCol}>
                        {/* Delivery Address */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3><FiMapPin /> Delivery Address</h3>
                            </div>
                            <div className={styles.addressInfo}>
                                <p className={styles.addressText}>{order.shippingAddress}</p>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3><FiCreditCard /> Payment Information</h3>
                            </div>
                            <div className={styles.paymentInfo}>
                                <div className={styles.paymentRow}>
                                    <span>Method</span>
                                    <span>{order.paymentMethod || 'COD'}</span>
                                </div>
                                <div className={styles.paymentRow}>
                                    <span>Status</span>
                                    <span className={styles.statusSuccess}>Paid</span>
                                </div>
                            </div>
                        </div>

                        {/* Pricing Summary */}
                        <div className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3>Order Summary</h3>
                            </div>
                            <div className={styles.summaryBody}>
                                <div className={styles.summaryRow}>
                                    <span>Items Subtotal</span>
                                    <span>₹{subtotal.toLocaleString()}</span>
                                </div>
                                {order.items.reduce((acc, item) => acc + ((item.originalPrice || item.price) - item.price) * item.quantity, 0) > 0 && (
                                    <div className={`${styles.summaryRow} ${styles.savingsHighlight}`}>
                                        <span>Total Savings</span>
                                        <span>- ₹{order.items.reduce((acc, item) => acc + ((item.originalPrice || item.price) - item.price) * item.quantity, 0).toLocaleString()}</span>
                                    </div>
                                )}
                                <div className={styles.summaryRow}>
                                    <span>Shipping Fee</span>
                                    <span>₹{(total - subtotal).toLocaleString()}</span>
                                </div>
                                <div className={`${styles.summaryRow} ${styles.total}`}>
                                    <span>Total Amount</span>
                                    <span>₹{total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
