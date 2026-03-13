import React, { useState } from 'react';
import styles from './UserAccount.module.css';
import { useAuth } from '../../Context/AuthContext';
import { Link } from 'react-router-dom';
import { FaUser, FaPhone, FaMapMarkerAlt, FaSignOutAlt } from 'react-icons/fa';
import axiosClient from '../../api/axiosClient';
import { toast } from 'react-toastify';

function UserAccount() {
    const { user, setUser, logout, handleAuthentication } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: user?.name || 'Customer Name',
        phone: user?.phone || '+91 00000 00000',
        email: user?.email || 'customer@example.com',
        address: user?.address || ''
    });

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
                        <button className={styles.navItem + ' ' + styles.active}>Profile Info</button>
                        <button className={styles.navItem} onClick={() => window.location.href = '/orders'}>My Orders</button>
                        <button className={styles.logoutBtn} onClick={logout}>
                            <FaSignOutAlt /> Logout
                        </button>
                    </nav>
                </div>

                <div className={styles.content}>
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
                </div>
            </div>
        </div>
    );
}

export default UserAccount;