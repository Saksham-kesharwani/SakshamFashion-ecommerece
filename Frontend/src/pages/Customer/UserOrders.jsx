import React, { useState, useEffect } from 'react';
import styles from './UserOrders.module.css';
import StatusBadge from '../../components/ui/StatusBadge/StatusBadge';
import axiosClient from '../../api/axiosClient';
import { toast } from 'react-toastify';

function UserOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await axiosClient.get('/orders/myorders');
                setOrders(res.data);
            } catch (error) {
                console.error(error);
                toast.error("Failed to load orders");
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return <div className={styles.ordersPage}><div className={styles.container}>Loading orders...</div></div>;
    }

    return (
        <div className={styles.ordersPage}>
                    <div className={styles.container}>
                <div className={styles.header}>
                    <h1>My Orders</h1>
                    <p>Track your orders and view order history</p>
                </div>

                <div className={styles.orderList}>
                    {orders.length > 0 ? (
                        orders.map(order => (
                            <div key={order.id} className={styles.orderCard}>
                                <div className={styles.orderHeader}>
                                    <div className={styles.orderInfo}>
                                        <span className={styles.orderId}>{order.id}</span>
                                        <span className={styles.orderDate}>{order.date}</span>
                                    </div>
                                    <StatusBadge status={order.status} />
                                </div>
                                
                                <div className={styles.orderBody}>
                                    <div className={styles.itemList}>
                                        {order.items.map((item, idx) => (
                                            <div key={idx} style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px'}}>
                                                {item.image && <img src={item.image} alt={item.title} style={{width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px'}} />}
                                                <p style={{margin: 0}}>{item.title} x {item.quantity} (Size: {item.size})</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className={styles.orderTotal}>
                                        <span>Total:</span>
                                        <span className={styles.price}>₹{order.total}</span>
                                    </div>
                                </div>

                                <div className={styles.orderActions}>
                                    <button className={styles.viewBtn}>View Details</button>
                                    <button className={styles.trackBtn}>Track Order</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={styles.noOrders}>
                            <h2>No orders found</h2>
                            <p>You haven't placed any orders yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default UserOrders;
