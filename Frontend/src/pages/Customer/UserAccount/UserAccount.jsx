import React, { useState, useEffect } from 'react';
import styles from './UserAccount.module.css';
import { useAuth } from '../../../hooks/useAuth';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
    FiUser, 
    FiPhone, 
    FiMapPin, 
    FiLogOut, 
    FiShield, 
    FiShoppingBag,
    FiPackage,
    FiChevronRight
} from 'react-icons/fi';
import axiosClient from '../../../api/axiosClient';
import { toast } from 'react-toastify';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';

function UserAccount() {
    const { user, setUser, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const getTabFromPath = (path) => {
        if (path === '/orders') return 'orders';
        if (path === '/security') return 'security';
        if (path === '/addresses') return 'addresses';
        return 'profile';
    };

    const [activeTab, setActiveTab] = useState(getTabFromPath(location.pathname));
    const [isEditing, setIsEditing] = useState(false);
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);

    useEffect(() => {
        const tab = getTabFromPath(location.pathname);
        setActiveTab(tab);
        if (tab === 'orders') {
            fetchOrders();
        }
    }, [location.pathname]);

    const handleTabChange = (tab) => {
        if (tab === 'profile') navigate('/account');
        else navigate(`/${tab}`);
    };

    const [profile, setProfile] = useState({
        name: user?.name || 'Customer Name',
        phone: user?.phone || '+91 00000 00000',
        email: user?.email || 'customer@example.com',
        address: user?.address || ''
    });

    const [securityData, setSecurityData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [isResetFlow, setIsResetFlow] = useState(false);
    const [otp, setOtp] = useState('');
    const [isOtpRequested, setIsOtpRequested] = useState(false);
    const [isOtpVerified, setIsOtpVerified] = useState(false); // New state
    const [securityLoading, setSecurityLoading] = useState(false);

    const [addresses] = useState([
        { id: 1, type: 'Home', address: '123, Fashion Street, Sector 12, Mumbai, 400001', isDefault: true },
        { id: 2, type: 'Office', address: 'Tech Park, Building B, Pune, 411001', isDefault: false }
    ]);

    const fetchOrders = async () => {
        setOrdersLoading(true);
        try {
            const res = await axiosClient.get('/orders/myorders');
            setOrders(res.data);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load orders");
        } finally {
            setOrdersLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            const res = await axiosClient.put('/auth/profile', profile);
            toast.success("Profile updated successfully!");
            setUser(res.data);
            setIsEditing(false);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update profile");
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (isResetFlow) {
            if (!isOtpVerified) return toast.error("Please verify OTP first");
            if (!securityData.newPassword) return toast.error("Please enter a new password");
            if (securityData.newPassword !== securityData.confirmPassword) return toast.error("Passwords do not match!");

            setSecurityLoading(true);
            try {
                await axiosClient.post('/auth/reset-password', {
                    phone: user.phone,
                    otp,
                    newPassword: securityData.newPassword
                });
                toast.success("Password reset successfully!");
                handleCancelReset();
            } catch (error) {
                toast.error(error.response?.data?.message || "Failed to reset password");
            } finally {
                setSecurityLoading(false);
            }
        } else {
            if (!securityData.currentPassword || !securityData.newPassword) return toast.error("Please fill in all fields");
            if (securityData.newPassword !== securityData.confirmPassword) return toast.error("New passwords do not match!");

            setSecurityLoading(true);
            try {
                await axiosClient.put('/auth/update-password', {
                    currentPassword: securityData.currentPassword,
                    newPassword: securityData.newPassword
                });
                toast.success("Password updated successfully!");
                setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            } catch (error) {
                toast.error(error.response?.data?.message || "Failed to update password");
            } finally {
                setSecurityLoading(false);
            }
        }
    };

    const handleSendResetOtp = async () => {
        setSecurityLoading(true);
        try {
            await axiosClient.post('/auth/request-otp', { phone: user.phone });
            setIsOtpRequested(true);
            setIsResetFlow(true);
            toast.success(`OTP sent to +91 ${user.phone}`);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send OTP");
        } finally {
            setSecurityLoading(false);
        }
    };

    const handleVerifyResetOtp = async () => {
        if (otp.length !== 6) return toast.error("Please enter 6-digit OTP");
        setSecurityLoading(true);
        try {
            await axiosClient.post('/auth/verify-otp-login', {
                phone: user.phone,
                otp,
                isReset: true
            });
            setIsOtpVerified(true);
            toast.success("OTP Verified! Set your new password.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Invalid OTP");
        } finally {
            setSecurityLoading(false);
        }
    };

    const handleCancelReset = () => {
        setIsResetFlow(false);
        setIsOtpRequested(false);
        setIsOtpVerified(false);
        setOtp('');
        setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    };

    const renderProfile = () => (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2>Personal Information</h2>
                {!isEditing ? (
                    <button className={styles.editBtn} onClick={() => setIsEditing(true)}>Edit Profile</button>
                ) : (
                    <div className={styles.editActions}>
                        <button className={styles.cancelBtn} onClick={() => setIsEditing(false)}>Cancel</button>
                        <button className={styles.saveBtn} onClick={handleSave}>Save Changes</button>
                    </div>
                )}
            </div>

            <div className={styles.infoGrid}>
                <div className={styles.infoGroup}>
                    <label><FiUser /> Full Name</label>
                    {isEditing ? (
                        <input type="text" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                    ) : (
                        <p>{profile.name}</p>
                    )}
                </div>
                <div className={styles.infoGroup}>
                    <label><FiPhone /> Phone Number</label>
                    <p className={styles.disabledInfo}>{profile.phone} (Verified)</p>
                </div>
                <div className={styles.infoGroup}>
                    <label><FiMapPin /> Default Address</label>
                    {isEditing ? (
                        <textarea value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
                    ) : (
                        <p>{profile.address || 'No address set'}</p>
                    )}
                </div>
            </div>
        </div>
    );

    const renderOrders = () => (
        <div className={styles.content}>
            <div className={styles.contentHeader}>
                <h2>My Orders</h2>
                <p>Track and manage your recent purchases</p>
            </div>
            {ordersLoading ? (
                <div className={styles.loadingState}>Loading your orders...</div>
            ) : orders.length > 0 ? (
                orders.map(order => (
                    <div key={order.id} className={styles.orderCard}>
                        <div className={styles.orderHeader}>
                            <div>
                                <span className={styles.orderId}>Order #{order.id}</span>
                                <span className={styles.orderDate}>{order.date}</span>
                            </div>
                            <StatusBadge status={order.status} />
                        </div>
                        <div className={styles.orderBody}>
                            <div className={styles.itemList}>
                                {order.items.map((item, idx) => (
                                    <div key={idx} className={styles.item}>
                                        {item.image && <img src={item.image} alt={item.title} className={styles.itemImage} />}
                                        <div className={styles.itemInfo}>
                                            <div className={styles.itemTitle}>{item.title}</div>
                                            <div className={styles.itemMeta}>
                                                <span>Qty: {item.quantity}</span>
                                                <span>•</span>
                                                <span>Size: {item.size}</span>
                                                {item.color && (
                                                    <>
                                                        <span>•</span>
                                                        <span>Color: {item.color}</span>
                                                    </>
                                                )}
                                            </div>
                                            <div className={styles.itemPrice}>₹{item.price || (order.total / item.quantity).toFixed(2)}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={styles.orderFooter}>
                            <div className={styles.orderTotalSection}>
                                <span className={styles.orderTotalLabel}>Total Amount</span>
                                <span className={styles.orderTotal}>₹{order.total}</span>
                            </div>
                            <div className={styles.orderActions}>
                                <button className={styles.viewBtn}>View Details</button>
                                <button className={styles.trackBtn}>Track Order</button>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className={`${styles.card} ${styles.emptyState}`}>
                    <FiShoppingBag size={48} color="var(--admin-text-muted)" />
                    <h3>No orders yet</h3>
                    <p>When you place orders, they will appear here. Start shopping to fill your history!</p>
                </div>
            )}
        </div>
    );

    const renderSecurity = () => (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2>Security Settings</h2>
            </div>
            <form onSubmit={handleUpdatePassword}>
                <div className={styles.infoGrid} style={{ gridTemplateColumns: '1fr' }}>
                    {!isResetFlow ? (
                        <div className={styles.infoGroup}>
                            <label>Current Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={securityData.currentPassword}
                                onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })}
                            />
                            <button 
                                type="button" 
                                className={styles.forgotBtn} 
                                onClick={handleSendResetOtp}
                                disabled={securityLoading}
                            >
                                Forgot Password?
                            </button>
                        </div>
                    ) : (
                        <div className={styles.infoGroup}>
                            <label>Verification OTP</label>
                            <div className={styles.otpRow}>
                                <input
                                    type="text"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    disabled={isOtpVerified}
                                    style={{ letterSpacing: isOtpVerified ? '4px' : 'normal' }}
                                />
                                {!isOtpVerified && (
                                    <button 
                                        type="button" 
                                        className={styles.verifyBtn}
                                        onClick={handleVerifyResetOtp}
                                        disabled={securityLoading || otp.length !== 6}
                                    >
                                        Verify
                                    </button>
                                )}
                            </div>
                            {isOtpVerified && <span className={styles.verifiedTag}>Verified ✓</span>}
                        </div>
                    )}

                    {(isOtpVerified || !isResetFlow) && (
                        <div className={styles.infoGrid}>
                            <div className={styles.infoGroup}>
                                <label>{isResetFlow ? "Set New Password" : "New Password"}</label>
                                <input
                                    type="password"
                                    placeholder="New Password"
                                    value={securityData.newPassword}
                                    onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })}
                                />
                            </div>
                            <div className={styles.infoGroup}>
                                <label>Confirm New Password</label>
                                <input
                                    type="password"
                                    placeholder="Confirm Password"
                                    value={securityData.confirmPassword}
                                    onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
                                />
                            </div>
                        </div>
                    )}
                </div>
                <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                    <button 
                        type="submit" 
                        className={styles.saveBtn} 
                        disabled={securityLoading || (isResetFlow && !isOtpVerified)}
                    >
                        {securityLoading ? "Updating..." : (isResetFlow ? "Reset Password" : "Update Password")}
                    </button>
                    {isResetFlow && (
                        <button type="button" className={styles.cancelBtn} onClick={handleCancelReset} disabled={securityLoading}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );

    const renderAddresses = () => (
        <div className={styles.content}>
            <div className={styles.cardHeader}>
                <h2>Saved Addresses</h2>
                <button className={styles.saveBtn}>+ Add New</button>
            </div>
            <div className={styles.infoGrid}>
                {addresses.map(addr => (
                    <div key={addr.id} className={styles.card} style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <span style={{ fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', color: 'var(--admin-text-muted)' }}>{addr.type}</span>
                            {addr.isDefault && <span style={{ color: 'var(--admin-primary)', fontSize: '12px', fontWeight: 600 }}>Default</span>}
                        </div>
                        <p style={{ fontSize: '14px', margin: '0 0 16px', lineHeight: 1.5 }}>{addr.address}</p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className={styles.editBtn} style={{ padding: '4px 12px' }}>Edit</button>
                            {!addr.isDefault && <button className={styles.editBtn} style={{ padding: '4px 12px', color: '#ef4444' }}>Delete</button>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className={styles.accountPage}>
            <div className={styles.container}>
                <div className={styles.sidebar}>
                    <div className={styles.userBrief}>
                        <div className={styles.avatar}>
                            {profile.name.charAt(0)}
                        </div>
                        <h3>{profile.name}</h3>
                        <p>{profile.phone}</p>
                    </div>
                    <nav className={styles.nav}>
                        <button
                            className={`${styles.navItem} ${activeTab === 'profile' ? styles.active : ''}`}
                            onClick={() => handleTabChange('profile')}
                        >
                            <FiUser size={18} /> Profile Information
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
                            onClick={() => handleTabChange('orders')}
                        >
                            <FiPackage size={18} /> My Orders
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === 'addresses' ? styles.active : ''}`}
                            onClick={() => handleTabChange('addresses')}
                        >
                            <FiMapPin size={18} /> Saved Addresses
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === 'security' ? styles.active : ''}`}
                            onClick={() => handleTabChange('security')}
                        >
                            <FiShield size={18} /> Security Settings
                        </button>
                        <button className={styles.logoutBtn} onClick={logout}>
                            <FiLogOut size={18} /> Logout
                        </button>
                    </nav>
                </div>

                <div className={styles.content}>
                    {activeTab === 'profile' && renderProfile()}
                    {activeTab === 'orders' && renderOrders()}
                    {activeTab === 'security' && renderSecurity()}
                    {activeTab === 'addresses' && renderAddresses()}
                </div>
            </div>
        </div>
    );
}

export default UserAccount;