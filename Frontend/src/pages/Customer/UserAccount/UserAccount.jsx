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
    FiChevronRight,
    FiPlus,
    FiEdit2,
    FiTrash2,
    FiStar,
    FiX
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
        email: user?.email || 'customer@example.com'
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

    // Address form state
    const emptyAddressForm = { type: 'Home', address: '', city: '', state: '', zip: '', country: 'India', phone: user?.phone?.toString() || '', email: user?.email || '', isDefault: false };
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [addressForm, setAddressForm] = useState(emptyAddressForm);
    const [addressLoading, setAddressLoading] = useState(false);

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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <label style={{ margin: 0 }}><FiMapPin /> Default Address</label>
                        {!isEditing && (
                            <button 
                                className={styles.linkBtn} 
                                onClick={() => handleTabChange('addresses')}
                                style={{ fontSize: '12px', color: 'var(--admin-primary)', border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                            >
                                Manage Addresses
                            </button>
                        )}
                    </div>
                    <p className={styles.addressSummary}>
                        {user?.addresses?.find(a => a.isDefault)?.address 
                            ? `${user.addresses.find(a => a.isDefault).address}, ${user.addresses.find(a => a.isDefault).city}, ${user.addresses.find(a => a.isDefault).state} - ${user.addresses.find(a => a.isDefault).zip}` 
                            : (user?.addresses?.[0] 
                            ? `${user.addresses[0].address}, ${user.addresses[0].city}, ${user.addresses[0].state} - ${user.addresses[0].zip}`
                            : 'No saved addresses yet')}
                    </p>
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
                                <button 
                                    className={styles.viewBtn}
                                    onClick={() => navigate(`/order/${order._id}`)}
                                >
                                    View Details
                                </button>
                                <button 
                                    className={styles.trackBtn}
                                    onClick={() => navigate(`/track-order/${order._id}`)}
                                >
                                    Track Order
                                </button>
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

    const openAddAddress = () => {
        setEditingAddressId(null);
        setAddressForm({ ...emptyAddressForm });
        setShowAddressForm(true);
    };

    const openEditAddress = (addr) => {
        setEditingAddressId(addr._id);
        setAddressForm({
            type: addr.type || 'Home',
            address: addr.address || '',
            city: addr.city || '',
            state: addr.state || '',
            zip: addr.zip || '',
            country: addr.country || 'India',
            phone: addr.phone || '',
            email: addr.email || '',
            isDefault: addr.isDefault || false
        });
        setShowAddressForm(true);
    };

    const handleAddressSubmit = async (e) => {
        e.preventDefault();
        setAddressLoading(true);
        try {
            let res;
            if (editingAddressId) {
                res = await axiosClient.put(`/auth/address/${editingAddressId}`, addressForm);
            } else {
                res = await axiosClient.post('/auth/address', addressForm);
            }
            setUser({ ...user, addresses: res.data });
            setShowAddressForm(false);
            toast.success(editingAddressId ? 'Address updated!' : 'Address added!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to save address');
        } finally {
            setAddressLoading(false);
        }
    };

    const handleDeleteAddress = async (id) => {
        if (!window.confirm('Delete this address?')) return;
        try {
            const res = await axiosClient.delete(`/auth/address/${id}`);
            setUser({ ...user, addresses: res.data });
            toast.success('Address deleted');
        } catch (error) {
            toast.error('Failed to delete address');
        }
    };

    const handleSetDefault = async (id) => {
        try {
            const res = await axiosClient.put(`/auth/address/${id}/default`);
            setUser({ ...user, addresses: res.data });
            toast.success('Default address updated');
        } catch (error) {
            toast.error('Failed to set default');
        }
    };

    const renderAddressForm = () => (
        <div className={styles.modalOverlay} onClick={() => setShowAddressForm(false)}>
            <div className={styles.addressFormModal} onClick={e => e.stopPropagation()}>
                <h3>{editingAddressId ? 'Edit Address' : 'Add New Address'}</h3>
                <form onSubmit={handleAddressSubmit}>
                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label>Address Type</label>
                            <select value={addressForm.type} onChange={e => setAddressForm({ ...addressForm, type: e.target.value })}>
                                <option value="Home">Home</option>
                                <option value="Office">Office</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Phone</label>
                            <input type="text" placeholder="Phone number" value={addressForm.phone} onChange={e => setAddressForm({ ...addressForm, phone: e.target.value })} required />
                        </div>
                        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                            <label>Street Address</label>
                            <input type="text" placeholder="House No, Street, Landmark" value={addressForm.address} onChange={e => setAddressForm({ ...addressForm, address: e.target.value })} required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>City</label>
                            <input type="text" placeholder="City" value={addressForm.city} onChange={e => setAddressForm({ ...addressForm, city: e.target.value })} required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>State</label>
                            <input type="text" placeholder="State" value={addressForm.state} onChange={e => setAddressForm({ ...addressForm, state: e.target.value })} required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>PIN Code</label>
                            <input type="text" placeholder="Pincode" value={addressForm.zip} onChange={e => setAddressForm({ ...addressForm, zip: e.target.value })} required />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Country</label>
                            <input type="text" placeholder="Country" value={addressForm.country} onChange={e => setAddressForm({ ...addressForm, country: e.target.value })} />
                        </div>
                        <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                            <label>Email (optional)</label>
                            <input type="email" placeholder="Email" value={addressForm.email} onChange={e => setAddressForm({ ...addressForm, email: e.target.value })} />
                        </div>
                    </div>
                    <div className={styles.formActions}>
                        <button type="button" className={styles.cancelBtn} onClick={() => setShowAddressForm(false)}>Cancel</button>
                        <button type="submit" className={styles.saveBtn} disabled={addressLoading}>
                            {addressLoading ? 'Saving...' : (editingAddressId ? 'Update Address' : 'Save Address')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

    const renderAddresses = () => {
        const addresses = user?.addresses || [];
        return (
            <div className={styles.content}>
                <div className={styles.cardHeader}>
                    <h2>Saved Addresses</h2>
                    <button className={styles.saveBtn} onClick={openAddAddress}><FiPlus style={{ marginRight: 6 }} /> Add New</button>
                </div>
                {addresses.length > 0 ? (
                    <div className={styles.addressGrid}>
                        {addresses.map(addr => (
                            <div key={addr._id} className={`${styles.addressCard} ${addr.isDefault ? styles.defaultCard : ''}`}>
                                <div className={styles.addressCardHeader}>
                                    <span className={styles.addressType}>{addr.type || 'Home'}</span>
                                    {addr.isDefault && <span className={styles.defaultBadge}>Default</span>}
                                </div>
                                <div className={styles.addressBody}>
                                    <p>{addr.address}</p>
                                    <p>{addr.city}, {addr.state} - {addr.zip}</p>
                                    <p>{addr.country}</p>
                                    <div className={styles.addressMeta}>
                                        📞 {addr.phone}{addr.email ? ` • ${addr.email}` : ''}
                                    </div>
                                </div>
                                <div className={styles.addressActions}>
                                    <button onClick={() => openEditAddress(addr)}><FiEdit2 size={13} /> Edit</button>
                                    {!addr.isDefault && (
                                        <>
                                            <button className={styles.setDefaultBtn} onClick={() => handleSetDefault(addr._id)}><FiStar size={13} /> Set Default</button>
                                            <button className={styles.deleteBtn} onClick={() => handleDeleteAddress(addr._id)}><FiTrash2 size={13} /> Delete</button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className={`${styles.card} ${styles.emptyState}`}>
                        <FiMapPin size={48} color="var(--admin-text-muted)" />
                        <h3>No saved addresses</h3>
                        <p>Add an address to speed up your checkout process.</p>
                    </div>
                )}
                {showAddressForm && renderAddressForm()}
            </div>
        );
    };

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