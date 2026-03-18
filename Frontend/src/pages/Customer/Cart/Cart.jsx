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
                                    <p className={styles.itemMeta}>Category: {item.category} | Size: {item.size}</p>
                                    
                                    <div className={styles.itemControls}>
                                        <div className={styles.quantity}>
                                            <button onClick={() => updateQuantity(item._id, item.size, item.quantity - 1)}><FiMinus /></button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)}><FiPlus /></button>
                                        </div>
                                        <div className={styles.itemPrice}>
                                            ₹{item.price * item.quantity}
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
                        <span>₹{subtotal}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Shipping</span>
                        <span>₹{shipping}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Tax (Calculated at checkout)</span>
                        <span>₹0</span>
                    </div>
                    <div className={`${styles.summaryRow} ${styles.total}`}>
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>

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
