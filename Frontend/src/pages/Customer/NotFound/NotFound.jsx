import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaExclamationTriangle, FaHome, FaArrowLeft } from 'react-icons/fa';
import styles from './NotFound.module.css';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.notFoundContainer}>
            <div className={styles.content}>
                <div className={styles.errorLabel}>404</div>
                <div className={styles.iconWrapper}>
                    <FaExclamationTriangle className={styles.warningIcon} />
                </div>
                
                <h1 className={styles.title}>Oops! Page Not Found</h1>
                <p className={styles.message}>
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <div className={styles.actionButtons}>
                    <button onClick={() => navigate(-1)} className={styles.backBtn}>
                        <FaArrowLeft /> Go Back
                    </button>
                    <Link to="/" className={styles.homeBtn}>
                        <FaHome /> Back to Home
                    </Link>
                </div>

                <div className={styles.suggestions}>
                    <p>Try searching for something else or browse our <Link to="/">Latest Collections</Link></p>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
