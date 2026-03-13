import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './Navbar.module.css'
import { FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa'
import { IoNotifications } from 'react-icons/io5'
import { CiSearch } from 'react-icons/ci'
import { useAuth } from '../../Context/AuthContext'
import { useCart } from '../../Context/CartContext'

function NavBar() {
    const { user } = useAuth();
    const { cart, cartCount } = useCart();
    const [search, setSearch] = useState('')
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

    // calculate total amount in cart
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleSearch = (e) => {
        e.preventDefault()
        if (search.trim()) {
            navigate(`/products?search=${encodeURIComponent(search)}`)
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
                    <select className={styles.catg}>
                        <option value="">All Categories</option>
                        <option value="shirts">Shirts</option>
                        <option value="tshirts">T-Shirts</option>
                        <option value="jeans">Jeans</option>
                        <option value="jackets">Jackets</option>
                    </select>
                    <div className={styles.searchIcon}><CiSearch /></div>
                    <input
                        className={styles.search}
                        type="text"
                        placeholder="Search product or brand..."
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
                    <button className={styles.notification} aria-label="Notifications"><IoNotifications /></button>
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