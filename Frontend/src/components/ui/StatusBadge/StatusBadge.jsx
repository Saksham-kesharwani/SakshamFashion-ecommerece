import React from 'react';
import styles from './StatusBadge.module.css';

const StatusBadge = ({ status, type }) => {
    // Determine type automatically from status string if not explicitly provided
    let badgeType = type;
    if (!badgeType) {
        const lowerStatus = status?.toLowerCase() || '';
        if (['active', 'delivered', 'shipped', 'in stock'].includes(lowerStatus)) {
            badgeType = 'success';
        } else if (['pending'].includes(lowerStatus)) {
            badgeType = 'warning';
        } else if (['inactive', 'cancelled', 'out of stock'].includes(lowerStatus)) {
            badgeType = 'danger';
        } else {
            badgeType = 'neutral';
        }
    }

    return (
        <span className={`${styles.badge} ${styles[badgeType]}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
