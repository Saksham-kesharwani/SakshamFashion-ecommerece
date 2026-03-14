import React, { useState, useEffect } from 'react';
import styles from './UserAccount.module.css';
import { useAuth } from '../../Context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaUser, FaPhone, FaMapMarkerAlt, FaSignOutAlt, FaShieldAlt, FaMapMarkedAlt, FaBoxOpen } from 'react-icons/fa';
import axiosClient from '../../api/axiosClient';
import { toast } from 'react-toastify';
import StatusBadge from '../../components/ui/StatusBadge/StatusBadge';

function UserAccount() {
    const { user, setUser, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // Sync tab with URL
    const getTabFromPath = (path) => {
        if (path === '/orders') return 'orders';
        if (path === '/security') return 'security';
        if (path === '/addresses') return 'addresses';
        return 'profile';
    };

    const [activeTab, setActiveTab] = useState(getTabFromPath(location.pathname));
    const [isEditing, setIsEditing] = useState(false);

    // Update tab if URL changes (e.g. back button)
    useEffect(() => {
        const tab = getTabFromPath(location.pathname);
        setActiveTab(tab);
        if (tab === 'orders') {
            fetchOrders();
        }
    }, [location.pathname]);

    // Update URL when tab changes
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

    // Security state
    const [securityData, setSecurityData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Addresses state (mock)
    const [addresses, setAddresses] = useState([
        { id: 1, type: 'Home', address: '123, Fashion Street, Sector 12, Mumbai, 400001', isDefault: true },
        { id: 2, type: 'Office', address: 'Tech Park, Building B, Pune, 411001', isDefault: false }
    ]);

    // Orders state
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);

    useEffect(() => {
        if (activeTab === 'orders') {
            fetchOrders();
        }
    }, [activeTab]);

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
            console.error(error);
        }
    };

    const handleUpdatePassword = (e) => {
        e.preventDefault();
        if (securityData.newPassword !== securityData.confirmPassword) {
            toast.error("New passwords do not match!");
            return;
        }
        toast.info("Password update feature coming soon!");
    };

    const renderProfile = () => (
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <h2>Personal Information</h2>
                {!isEditing ? (
                    <button className={styles.editBtn} onClick={() => setIsEditing(true)}>Edit Profile</button>
                ) : (
                    <div className={styles.editActions}>
                        <button className={styles.saveBtn} onClick={handleSave}>Save</button>
                        <button className={styles.cancelBtn} onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                )}
            </div>

            <div className={styles.infoGrid}>
                <div className={styles.infoGroup}>
                    <label><FaUser /> Full Name</label>
                    {isEditing ? (
                        <input type="text" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                    ) : (
                        <p>{profile.name}</p>
                    )}
                </div>
                <div className={styles.infoGroup}>
                    <label><FaPhone /> Phone Number</label>
                    <p className={styles.disabledInfo}>{profile.phone} (Verified)</p>
                </div>
                <div className={styles.infoGroup}>
                    <label><FaMapMarkerAlt /> Default Address</label>
                    {isEditing ? (
                        <textarea value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
                    ) : (
                        <p>{profile.address}</p>
                    )}
                </div>
            </div>
        </div>
    );

    const renderOrders = () => (
        <div className={styles.ordersContent}>
            <div className={styles.tabHeader}>
                <h2>My Orders</h2>
                <p>Track and manage your recent purchases</p>
            </div>

            {ordersLoading ? (
                <div className={styles.loadingState}>Loading your orders...</div>
            ) : orders.length > 0 ? (
                <div className={styles.orderList}>
                    {orders.map(order => (
                        <div key={order.id} className={styles.orderCard}>
                            <div className={styles.orderHeader}>
                                <div className={styles.orderInfo}>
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
                                            <div className={styles.itemDetails}>
                                                <p>{item.title}</p>
                                                <small>Qty: {item.quantity} | Size: {item.size}</small>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className={styles.orderTotal}>
                                    <span>Total Amount</span>
                                    <span className={styles.price}>₹{order.total}</span>
                                </div>
                            </div>

                            <div className={styles.orderActions}>
                                <button className={styles.viewBtn}>View Details</button>
                                <button className={styles.trackBtn}>Track Order</button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.noOrders}>
                    <FaBoxOpen size={50} color="#e2e8f0" />
                    <h3>No orders found</h3>
                    <p>You haven't placed any orders yet.</p>
                </div>
            )}
        </div>
    );

    const renderSecurity = () => (
        <div className={styles.securityContent}>
            <div className={styles.tabHeader}>
                <h2>Security Settings</h2>
                <p>Manage your account password and security preferences</p>
            </div>

            <div className={styles.card}>
                <form className={styles.securityForm} onSubmit={handleUpdatePassword}>
                    <h3>Change Password</h3>
                    <div className={styles.infoGrid}>
                        <div className={styles.infoGroup}>
                            <label>Current Password</label>
                            <input
                                type="password"
                                placeholder="Enter current password"
                                value={securityData.currentPassword}
                                onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })}
                            />
                        </div>
                        <div className={styles.infoGroup}>
                            <label>New Password</label>
                            <input
                                type="password"
                                placeholder="Enter new password"
                                value={securityData.newPassword}
                                onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })}
                            />
                        </div>
                        <div className={styles.infoGroup}>
                            <label>Confirm New Password</label>
                            <input
                                type="password"
                                placeholder="Re-type new password"
                                value={securityData.confirmPassword}
                                onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
                            />
                        </div>
                    </div>
                    <button type="submit" className={styles.saveBtn} style={{ marginTop: '20px' }}>Update Password</button>
                </form>
            </div>

            <div className={styles.card} style={{ marginTop: '30px' }}>
                <h3>Privacy Preferences</h3>
                <div className={styles.checkboxGroup}>
                    <label className={styles.checkboxItem}>
                        <input type="checkbox" defaultChecked />
                        <span>Receive promotional emails and newsletters</span>
                    </label>
                    <label className={styles.checkboxItem}>
                        <input type="checkbox" defaultChecked />
                        <span>Share order updates via SMS</span>
                    </label>
                </div>
            </div>
        </div>
    );

    const renderAddresses = () => (
        <div className={styles.addressesContent}>
            <div className={styles.tabHeader}>
                <h2>Saved Addresses</h2>
                <p>Manage your shipping and billing addresses</p>
            </div>

            <div className={styles.addressList}>
                {addresses.map(addr => (
                    <div key={addr.id} className={styles.addressCard}>
                        <div className={styles.addressHeader}>
                            <span className={styles.addressType}>{addr.type}</span>
                            {addr.isDefault && <span className={styles.defaultBadge}>Default</span>}
                        </div>
                        <p className={styles.addressText}>{addr.address}</p>
                        <div className={styles.addressActions}>
                            <button className={styles.editLink}>Edit</button>
                            {!addr.isDefault && <button className={styles.deleteLink}>Delete</button>}
                        </div>
                    </div>
                ))}
                <div className={styles.addAddressBtn}>
                    <span>+ Add New Address</span>
                </div>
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
                            <FaUser /> Profile Info
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
                            onClick={() => handleTabChange('orders')}
                        >
                            <FaMapMarkerAlt /> My Orders
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === 'security' ? styles.active : ''}`}
                            onClick={() => handleTabChange('security')}
                        >
                            <FaShieldAlt /> Security
                        </button>
                        <button
                            className={`${styles.navItem} ${activeTab === 'addresses' ? styles.active : ''}`}
                            onClick={() => handleTabChange('addresses')}
                        >
                            <FaMapMarkedAlt /> Saved Addresses
                        </button>
                        <button className={styles.logoutBtn} onClick={logout}>
                            <FaSignOutAlt /> Logout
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