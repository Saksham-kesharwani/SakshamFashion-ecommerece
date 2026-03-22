import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Cart.module.css';
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../../../hooks/useCart';
import { useAuth } from '../../../hooks/useAuth';
import axiosClient from '../../../api/axiosClient';
import { toast } from 'react-toastify';

function Cart() {
    const { cart, removeFromCart, updateQuantity, clearCart, cartCount } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const totalOriginal = cart.reduce((acc, item) => acc + ((item.originalPrice || item.price) * item.quantity), 0);
    const totalSavings = totalOriginal - subtotal;
    const shipping = subtotal > 0 ? 99 : 0;
    const total = subtotal + shipping;

    const handleCheckout = () => {
        if (!user) {
            toast.info("Please login to proceed to checkout");
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };

    if (cartCount === 0) {
        return (
            <div className={styles.cartPage}>
                <div className={styles.emptyCart}>
                    <div className={styles.emptyIcon}>
                        <FiShoppingCart />
                    </div>
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added anything to your cart yet. Let's find something special for you!</p>
                    <Link to="/" className={styles.shopBtn}>Start Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.cartPage}>
            <div className={styles.container}>
                <div className={styles.cartList}>
                    <div className={styles.header}>
                        <h1>Shopping Cart</h1>
                        <span>{cartCount} Items</span>
                    </div>

                    <div className={styles.items}>
                        {cart.map(item => (
                            <div key={item._id} className={styles.cartItem}>
                                <div className={styles.itemImage} onClick={() => navigate(`/product/${item._id}`)} style={{ cursor: 'pointer' }}>
                                    <img src={item.images[0]} alt={item.title} />
                                </div>
                                <div className={styles.itemInfo}>
                                    <div className={styles.itemHeader}>
                                        <h3 onClick={() => navigate(`/product/${item._id}`)} style={{ cursor: 'pointer' }}>{item.title}</h3>
                                        <button className={styles.removeBtn} onClick={() => removeFromCart(item._id, item.size)}>
                                        <FiTrash2 />
                                        </button>
                                    </div>
                                    <p className={styles.itemMeta}>Size: {item.size}</p>
                                    
                                    <div className={styles.itemControls}>
                                        <div className={styles.quantity}>
                                            <button onClick={() => updateQuantity(item._id, item.size, item.quantity - 1)}><FiMinus /></button>
                                            <span>{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)}
                                                disabled={item.quantity >= (item.sizeStock?.find(s => s.size === item.size)?.stock || 0)}
                                                title={item.quantity >= (item.sizeStock?.find(s => s.size === item.size)?.stock || 0) ? "Maximum stock reached" : ""}
                                            >
                                                <FiPlus />
                                            </button>
                                        </div>
                                        <div className={styles.itemPricing}>
                                            <div className={styles.priceInfo}>
                                                <span className={styles.currentPrice}>₹{item.price?.toLocaleString()}</span>
                                                {item.originalPrice && item.originalPrice > item.price && (
                                                    <span className={styles.originalPrice}>₹{item.originalPrice.toLocaleString()}</span>
                                                )}
                                                {item.discountPercent > 0 && (
                                                    <span className={styles.discountBadge}>{item.discountPercent}% OFF</span>
                                                )}
                                            </div>
                                            <div className={styles.itemTotal}>
                                                ₹{(item.price * item.quantity).toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link to="/" className={styles.backBtn}>
                        <FiArrowLeft /> Keep Shopping
                    </Link>
                </div>

                <div className={styles.summary}>
                    <h2>Order Summary</h2>
                    <div className={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Shipping</span>
                        <span>₹{shipping.toLocaleString()}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Tax (Calculated at checkout)</span>
                        <span>₹0</span>
                    </div>
                    <div className={`${styles.summaryRow} ${styles.total}`}>
                        <span>Total</span>
                        <span>₹{total.toLocaleString()}</span>
                    </div>
                    {totalSavings > 0 && (
                        <div className={`${styles.summaryRow} ${styles.savings}`}>
                            <span>Total Savings</span>
                            <span> ₹{totalSavings.toLocaleString()}</span>
                        </div>
                    )}

                    <button className={styles.checkoutBtn} onClick={handleCheckout} disabled={isCheckingOut}>
                        {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                    </button>

                    <div className={styles.paymentMethods}>
                        <p>We Accept</p>
                        <div className={styles.methodIcons}>
                            <span>UPI</span>
                            <span>Card</span>
                            <span>COD</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;
