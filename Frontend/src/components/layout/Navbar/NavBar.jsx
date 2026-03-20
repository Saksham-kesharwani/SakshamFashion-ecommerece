import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './Navbar.module.css'
import { FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa'
import { IoNotifications } from 'react-icons/io5'
import { FiSearch } from 'react-icons/fi'
import { useAuth } from '../../../hooks/useAuth'
import { useCart } from '../../../hooks/useCart'
import { useNotifications } from '../../../Context/NotificationContext'
import NotificationDropdown from '../../Notification/NotificationDropdown'
import axiosClient from '../../../api/axiosClient'

function NavBar() {
    const [search, setSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [suggestions, setSuggestions] = useState([])
    const [showSuggestions, setShowSuggestions] = useState(false)
    const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [showNotifications, setShowNotifications] = useState(false)
    const { user } = useAuth();
    const { cart, cartCount, cartTotal } = useCart();
    const { unreadCount, markAllRead } = useNotifications();
    const navigate = useNavigate()

    const searchRef = useRef(null)

    // Close suggestions on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Debounced Suggestions Fetching
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (search.trim().length >= 2) {
                try {
                    setIsLoadingSuggestions(true)
                    const res = await axiosClient.get(`/products/suggestions?q=${encodeURIComponent(search.trim())}`)
                    setSuggestions(res.data)
                    setShowSuggestions(true)
                } catch (err) {
                    console.error("Suggestions error:", err)
                    setSuggestions([])
                } finally {
                    setIsLoadingSuggestions(false)
                }
            } else {
                setSuggestions([])
                setShowSuggestions(false)
            }
        }, 300)

        return () => clearTimeout(timer)
    }, [search])

    const handleSearch = (e) => {
        e.preventDefault()
        if (search.trim() || selectedCategory) {
            navigate(`/search?q=${encodeURIComponent(search.trim())}&category=${selectedCategory}`)
            setMenuOpen(false)
            setShowSuggestions(false)
        }
    }

    const handleSuggestionClick = (suggestion) => {
        setSearch(suggestion.title)
        setShowSuggestions(false)
        navigate(`/product/${suggestion._id}`)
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

                {/* Search Bar Structure */}
                <div className={styles.searchWrapper} ref={searchRef}>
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
                        <button type="submit" className={styles.searchIcon} style={{ cursor: 'pointer' }}><FiSearch /></button>
                        <input
                            className={styles.search}
                            type="text"
                            placeholder="Search for product or category..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onFocus={() => search.length >= 2 && setShowSuggestions(true)}
                        />
                    </form>

                        {showSuggestions && (suggestions.length > 0 || isLoadingSuggestions) && (
                            <div className={styles.suggestionsDropdown}>
                                {isLoadingSuggestions && (
                                    <div className={styles.suggestionItem}>Loading...</div>
                                )}
                                {!isLoadingSuggestions && suggestions.map(suggestion => (
                                    <div
                                        key={suggestion._id}
                                        className={styles.suggestionItem}
                                        onClick={() => handleSuggestionClick(suggestion)}
                                    >
                                        <FiSearch className={styles.miniSearchIcon} />
                                        <span className={styles.suggestionTitle}>{suggestion.title}</span>
                                        <span className={styles.suggestionCategory}>in {suggestion.category}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                </div>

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

export default React.memo(NavBar);