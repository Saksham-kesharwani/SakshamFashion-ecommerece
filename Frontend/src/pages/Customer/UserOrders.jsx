import React, { useState } from 'react';
import styles from './UserOrders.module.css';
import StatusBadge from '../../components/ui/StatusBadge/StatusBadge';

function UserOrders() {
    // Mock data for user orders
    const orders = [
        {
            id: '#SF-10254',
            date: 'Oct 24, 2023',
            total: 3897,
            status: 'Delivered',
            items: [
                { title: 'Cotton Linen Shirt', quantity: 1 },
                { title: 'Slim Fit Jeans', quantity: 1 }
            ]
        },
        {
            id: '#SF-10255',
            date: 'Oct 26, 2023',
            total: 1299,
            status: 'Shipped',
            items: [
                { title: 'Graphic Tee', quantity: 1 }
            ]
        },
        {
            id: '#SF-10256',
            date: 'Oct 28, 2023',
            total: 4500,
            status: 'Pending',
            items: [
                { title: 'Winter Jacket', quantity: 1 }
            ]
        }
    ];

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
                                            <p key={idx}>{item.title} x {item.quantity}</p>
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
