import React from 'react'
import styles from './AdminSettings.module.css'
import templateStyles from '../AdminPageTemplate.module.css'

function AdminSettings() {
    const handleSave = (e) => {
        e.preventDefault();
        alert('Settings saved successfully!');
    };

    return (
        <div className={templateStyles.adminPage}>
            <h1 style={{ border: 'none', marginBottom: '24px' }}>Store Settings</h1>

            <div className={styles.settingsContainer}>
                <form onSubmit={handleSave}>
                    {/* General Section */}
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>General Information</h2>
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label>Store Name</label>
                                <input type="text" defaultValue="SakshamFashion Ecommerce" />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Support Email</label>
                                <input type="email" defaultValue="support@sakshamfashion.com" />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Support Phone</label>
                                <input type="text" defaultValue="+91 98765 43210" />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Store Website</label>
                                <input type="text" defaultValue="www.sakshamfashion.com" />
                            </div>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label>Store Address</label>
                                <textarea defaultValue="123 Fashion Street, Phase 2, New Delhi, India 110001"></textarea>
                            </div>
                        </div>
                    </div>

                    {/* Regional Section */}
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Currency & Region</h2>
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label>Primary Currency</label>
                                <select defaultValue="INR">
                                    <option value="INR">Indian Rupee (₹)</option>
                                    <option value="USD">US Dollar ($)</option>
                                    <option value="EUR">Euro (€)</option>
                                </select>
                            </div>
                            <div className={styles.formGroup}>
                                <label>Timezone</label>
                                <select defaultValue="IST">
                                    <option value="IST">Asia/Kolkata (IST)</option>
                                    <option value="UTC">Coordinated Universal Time (UTC)</option>
                                    <option value="PST">Pacific Standard Time (PST)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Business Section */}
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Business Settings</h2>
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label>Order ID Prefix</label>
                                <input type="text" defaultValue="SF-" />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Tax Percentage (%)</label>
                                <input type="number" defaultValue="12" />
                            </div>
                        </div>
                    </div>

                    <button type="submit" className={styles.saveBtn}>Save Changes</button>
                </form>
            </div>
        </div>
    )
}

export default AdminSettings