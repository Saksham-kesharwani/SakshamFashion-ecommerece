import React from 'react';
import styles from './StatCard.module.css';

const StatCard = ({ title, value, icon, trend, trendType = 'neutral', colorScheme }) => {
    return (
        <div className={styles.statCard}>
            <div className={styles.statHeader}>
                <h3>{title}</h3>
                <div 
                    className={styles.iconBox} 
                    style={{ background: colorScheme.bg, color: colorScheme.color }}
                >
                    {icon}
                </div>
            </div>
            <div className={styles.statBody}>
                <p className={styles.statValue}>{value}</p>
                {trend && (
                    <span className={`${styles.trend} ${styles[trendType]}`}>
                        {trend}
                    </span>
                )}
            </div>
        </div>
    );
};

export default StatCard;
