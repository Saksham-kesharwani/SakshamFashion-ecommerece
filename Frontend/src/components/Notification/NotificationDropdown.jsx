import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../layout/Navbar/Navbar.module.css';
import { FiBell, FiCheck, FiTrash2, FiClock, FiX } from 'react-icons/fi';
import { useNotifications } from '../../Context/NotificationContext';

const NotificationDropdown = ({ onClose }) => {
    const { 
        notifications, 
        unreadCount, 
        markAsRead, 
        markAllRead, 
        deleteNotification 
    } = useNotifications();
    const navigate = useNavigate();

    const handleNotificationClick = (notification) => {
        if (!notification.isRead) {
            markAsRead(notification._id);
        }
        if (notification.link) {
            navigate(notification.link);
            onClose();
        }
    };

    const formatTime = (date) => {
        const diff = Date.now() - new Date(date).getTime();
        const minutes = Math.floor(diff / 1000 / 60);
        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        return new Date(date).toLocaleDateString();
    };

    return (
        <div className={styles.notificationDropdown}>
            <div className={styles.notificationHeader}>
                <h3>Notifications {unreadCount > 0 && `(${unreadCount})`}</h3>
                <div className={styles.headerActions}>
                    {unreadCount > 0 && (
                        <button onClick={markAllRead} title="Mark all as read">
                            <FiCheck />
                        </button>
                    )}
                    <button onClick={onClose} className={styles.closeBtn}>
                        <FiX />
                    </button>
                </div>
            </div>

            <div className={styles.notificationList}>
                {notifications.length === 0 ? (
                    <div className={styles.emptyState}>
                        <FiBell size={40} />
                        <p>No notifications yet</p>
                    </div>
                ) : (
                    notifications.map(item => (
                        <div 
                            key={item._id} 
                            className={`${styles.notificationItem} ${!item.isRead ? styles.unread : ''} ${styles[item.type]}`}
                            onClick={() => handleNotificationClick(item)}
                        >
                            <div className={styles.itemContent}>
                                <div className={styles.itemTitle}>{item.title}</div>
                                <div className={styles.itemMessage}>{item.message}</div>
                                <div className={styles.itemTime}>
                                    <FiClock size={12} /> {formatTime(item.createdAt)}
                                </div>
                            </div>
                            <button 
                                className={styles.deleteBtn}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteNotification(item._id);
                                }}
                            >
                                <FiTrash2 size={14} />
                            </button>
                        </div>
                    ))
                )}
            </div>
            
            {notifications.length > 0 && (
                <div className={styles.notificationFooter}>
                    {/* Optional: Add a "View All" link if needed */}
                </div>
            )}
        </div>
    );
};

export default NotificationDropdown;
