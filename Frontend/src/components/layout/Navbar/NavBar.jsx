import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './Navbar.module.css'
import { FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa'
import { IoNotifications } from 'react-icons/io5'
import { CiSearch } from 'react-icons/ci'
import { useAuth } from '../../../hooks/useAuth'
import { useCart } from '../../../hooks/useCart'
import { useNotifications } from '../../../Context/NotificationContext'
import NotificationDropdown from '../../Notification/NotificationDropdown'

function NavBar() {
    const { user } = useAuth();
    const { cart, cartCount } = useCart();
    const { unreadCount, markAllRead } = useNotifications();
    const [search, setSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [menuOpen, setMenuOpen] = useState(false)
    const [showNotifications, setShowNotifications] = useState(false)
    const navigate = useNavigate()

    // calculate total amount in cart
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleSearch = (e) => {
        e.preventDefault()
        if (search.trim() || selectedCategory) {
            // Since /products is removed, for now we just redirect to home
            // In a real app, you might filter the home page sections
            navigate('/')
            setMenuOpen(false)
        }
    }

    return (
        <header>
            {/* Top bar — hidden on mobile */}
            <div className={styles.headerTop}>
                <div className={styles.cont}>
                    <Link className={styles.Link} to="/contact">Wholesale Enquiry</Link>
                    <Link className={styles.Link} to="/contact">Leave a Review</Link>
                    <Link className={styles.Link} to="/about">About Us</Link>
                    <Link className={styles.Link} to="/contact">Contact Us</Link>
                    {
                        user ? (
                            <>
                                <Link className={`${styles.Link} ${styles.heighlight}`} to="/account">Account</Link>
                                <Link className={`${styles.Link} ${styles.heighlight}`} to="/orders">Orders</Link>
                            </>
                        ) : (
                            <Link className={`${styles.Link} ${styles.heighlight}`} to="/login">Login or Sign Up</Link>
                        )
                    }
                </div>
            </div>

            {/* Main nav */}
            <div className={styles.mainNav}>
                {/* Hamburger — mobile only, placed left */}
                <button
                    className={styles.hamburger}
                    aria-label="Toggle menu"
                    onClick={() => setMenuOpen(o => !o)}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
                <Link className={styles.logo} to={"/"}>Saksham Fashion</Link>

                <form className={styles.inputField} onSubmit={handleSearch}>
                    <select
                        className={styles.catg}
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="T-Shirt">T-Shirts</option>
                        <option value="Shirt">Shirts</option>
                        <option value="Formal Shirt">Formal Shirts</option>
                        <option value="Jeans">Jeans</option>
                        <option value="Pants">Pants</option>
                        <option value="Jacket">Jackets</option>
                        <option value="Sweater">Sweaters</option>
                        <option value="Ethnic">Ethnic Wear</option>
                    </select>
                    <div className={styles.searchIcon} onClick={handleSearch} style={{ cursor: 'pointer' }}><CiSearch /></div>
                    <input
                        className={styles.search}
                        type="text"
                        placeholder="Search for product or category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </form>

                <div className={styles.Buttons}>
                    <Link to="/cart" className={styles.cart}>
                        <div className={styles.cartWrapper} aria-label="Cart">
                            <FaShoppingBag />
                            {cartCount > 0 && (
                                <span className={styles.cartBadgeCount}>{cartCount}</span>
                            )}
                        </div>
                        {cartTotal > 0 && (
                            <span className={styles.cartTotal}>₹{cartTotal.toLocaleString('en-IN')}</span>
                        )}
                    </Link>
                    
                    <div style={{ position: 'relative' }}>
                        <button 
                            className={styles.notification} 
                            aria-label="Notifications"
                            onClick={() => {
                                setShowNotifications(!showNotifications);
                                setMenuOpen(false);
                            }}
                        >
                            <IoNotifications />
                            {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
                        </button>
                        {showNotifications && (
                            <NotificationDropdown onClose={() => setShowNotifications(false)} />
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile slide-down menu */}
            {menuOpen && (
                <div className={styles.mobileMenu}>
                    {
                        user ? (
                            <>
                                <Link className={`${styles.mobileLink}`} to="/account" onClick={() => setMenuOpen(false)}>Account</Link>
                                <Link className={`${styles.mobileLink}`} to="/orders" onClick={() => setMenuOpen(false)}>Orders</Link>
                            </>
                        ) : (
                            <Link className={`${styles.mobileLink}`} to="/login" onClick={() => setMenuOpen(false)}>Login or Sign Up</Link>
                        )
                    }
                    <Link className={styles.mobileLink} to="/contact" onClick={() => setMenuOpen(false)}>Wholesale Enquiry</Link>
                    <Link className={styles.mobileLink} to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
                    <Link className={styles.mobileLink} to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
                </div>
            )}
        </header>
    )
}

export default React.memo(NavBar)