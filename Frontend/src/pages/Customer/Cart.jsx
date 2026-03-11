import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Cart.module.css';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft } from 'react-icons/fa';

function Cart() {
    // Mock data for cart items
    const [cartItems, setCartItems] = useState([
        {
            _id: '1',
            title: 'Cotton Linen Shirt',
            price: 1299,
            quantity: 1,
            images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=200'],
            size: 'M',
            category: 'Shirts'
        },
        {
            _id: '2',
            title: 'Slim Fit Jeans',
            price: 2499,
            quantity: 1,
            images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=200'],
            size: '32',
            category: 'Jeans'
        }
    ]);

    const updateQuantity = (id, delta) => {
        setCartItems(prev => prev.map(item => 
            item._id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        ));
    };

    const removeItem = (id) => {
        setCartItems(prev => prev.filter(item => item._id !== id));
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 99 : 0;
    const total = subtotal + shipping;

    if (cartItems.length === 0) {
        return (
            <div className={styles.emptyCart}>
                <div className={styles.emptyIcon}>🛒</div>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/products" className={styles.shopBtn}>Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className={styles.cartPage}>
            <div className={styles.container}>
                <div className={styles.cartList}>
                    <div className={styles.header}>
                        <h1>Shopping Cart</h1>
                        <span>{cartItems.length} Items</span>
                    </div>

                    <div className={styles.items}>
                        {cartItems.map(item => (
                            <div key={item._id} className={styles.cartItem}>
                                <div className={styles.itemImage}>
                                    <img src={item.images[0]} alt={item.title} />
                                </div>
                                <div className={styles.itemInfo}>
                                    <div className={styles.itemHeader}>
                                        <h3>{item.title}</h3>
                                        <button className={styles.removeBtn} onClick={() => removeItem(item._id)}>
                                            <FaTrash />
                                        </button>
                                    </div>
                                    <p className={styles.itemMeta}>Category: {item.category} | Size: {item.size}</p>
                                    
                                    <div className={styles.itemControls}>
                                        <div className={styles.quantity}>
                                            <button onClick={() => updateQuantity(item._id, -1)}><FaMinus /></button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item._id, 1)}><FaPlus /></button>
                                        </div>
                                        <div className={styles.itemPrice}>
                                            ₹{item.price * item.quantity}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link to="/products" className={styles.backBtn}>
                        <FaArrowLeft /> Keep Shopping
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

                    <button className={styles.checkoutBtn} onClick={() => alert('Proceeding to Checkout...')}>
                        Proceed to Checkout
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
