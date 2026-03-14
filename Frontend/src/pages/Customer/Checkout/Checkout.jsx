import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Checkout.module.css';
import { FaMapMarkerAlt, FaCreditCard, FaMoneyBillWave, FaMobileAlt, FaShoppingBag } from 'react-icons/fa';
import { useCart } from '../../../Context/CartContext';
import { useAuth } from '../../../Context/AuthContext';
import axiosClient from '../../../api/axiosClient';
import { toast } from 'react-toastify';

function Checkout() {
    const { cart, clearCart, cartCount } = useCart();
    const { user, setUser } = useAuth();
    const navigate = useNavigate();
    
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [address, setAddress] = useState(user?.address || '');
    const [isEditingAddress, setIsEditingAddress] = useState(!user?.address);

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 99 : 0;
    const total = subtotal + shipping;

    useEffect(() => {
        if (cartCount === 0) {
            navigate('/cart');
        }
    }, [cartCount, navigate]);

    const handlePlaceOrder = async () => {
        if (!address.trim()) {
            toast.error("Please provide a delivery address");
            return;
        }

        try {
            setIsProcessing(true);
            
            // If address was changed and it's different from user's saved address, update profile too
            if (address !== user.address) {
                try {
                    const res = await axiosClient.put('/auth/profile', { ...user, address });
                    setUser(res.data);
                } catch (err) {
                    console.warn("Failed to update permanent address, but proceeding with order");
                }
            }

            const orderData = {
                items: cart.map(item => ({
                    product: item._id,
                    title: item.title,
                    price: item.price,
                    size: item.size,
                    quantity: item.quantity,
                    image: item.images && item.images.length > 0 ? item.images[0] : ''
                })),
                totalAmount: total,
                shippingAddress: address,
                paymentMethod: paymentMethod
            };

            const response = await axiosClient.post('/orders', orderData);
            toast.success("Order placed successfully!");
            await clearCart();
            navigate('/order-success', { state: { orderId: response.data._id } });
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Failed to place order");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className={styles.checkoutPage}>
            <div className={styles.container}>
                <div className={styles.leftCol}>
                    <div className={styles.checkoutSection}>
                        <h2 className={styles.sectionTitle}>
                            <FaMapMarkerAlt /> Delivery Address
                        </h2>
                        
                        {!isEditingAddress ? (
                            <div className={styles.addressCard}>
                                <h3>Shipping to {user?.name}</h3>
                                <p>{address}</p>
                                <button 
                                    className={styles.editBtn} 
                                    onClick={() => setIsEditingAddress(true)}
                                >
                                    Change
                                </button>
                            </div>
                        ) : (
                            <div>
                                <textarea 
                                    className={styles.addressInput}
                                    placeholder="Enter your full address (House No, Street, Landmark, City, State, Pincode)"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    rows="4"
                                />
                                {user?.address && (
                                    <button 
                                        className={styles.editBtn} 
                                        style={{position: 'static', marginBottom: '10px'}}
                                        onClick={() => {
                                            setAddress(user.address);
                                            setIsEditingAddress(false);
                                        }}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        )}

                        <h2 className={styles.sectionTitle} style={{marginTop: '40px'}}>
                            <FaCreditCard /> Payment Method
                        </h2>
                        
                        <div className={styles.paymentMethods}>
                            <div 
                                className={`${styles.methodOption} ${paymentMethod === 'COD' ? styles.active : ''}`}
                                onClick={() => setPaymentMethod('COD')}
                            >
                                <input 
                                    type="radio" 
                                    checked={paymentMethod === 'COD'} 
                                    onChange={() => setPaymentMethod('COD')} 
                                />
                                <div className={styles.methodInfo}>
                                    <span className={styles.methodName}>Cash on Delivery (COD)</span>
                                    <span className={styles.methodDesc}>Pay when you receive your order</span>
                                </div>
                                <FaMoneyBillWave style={{marginLeft: 'auto', color: '#10b981'}} />
                            </div>

                            <div 
                                className={`${styles.methodOption} ${paymentMethod === 'UPI' ? styles.active : ''}`}
                                onClick={() => setPaymentMethod('UPI')}
                            >
                                <input 
                                    type="radio" 
                                    checked={paymentMethod === 'UPI'} 
                                    onChange={() => setPaymentMethod('UPI')} 
                                />
                                <div className={styles.methodInfo}>
                                    <span className={styles.methodName}>UPI / QR Code</span>
                                    <span className={styles.methodDesc}>Scanner or UPI ID (Mock)</span>
                                </div>
                                <FaMobileAlt style={{marginLeft: 'auto', color: '#6366f1'}} />
                            </div>

                            <div 
                                className={`${styles.methodOption} ${paymentMethod === 'CARD' ? styles.active : ''}`}
                                onClick={() => setPaymentMethod('CARD')}
                            >
                                <input 
                                    type="radio" 
                                    checked={paymentMethod === 'CARD'} 
                                    onChange={() => setPaymentMethod('CARD')} 
                                />
                                <div className={styles.methodInfo}>
                                    <span className={styles.methodName}>Credit / Debit Card</span>
                                    <span className={styles.methodDesc}>All major cards accepted (Mock)</span>
                                </div>
                                <FaCreditCard style={{marginLeft: 'auto', color: '#f59e0b'}} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.rightCol}>
                    <div className={styles.orderSummary}>
                        <h2>Order Summary</h2>
                        <div className={styles.itemList}>
                            {cart.map(item => (
                                <div key={`${item._id}-${item.size}`} className={styles.summaryItem}>
                                    <img src={item.images[0]} alt={item.title} />
                                    <div className={styles.itemDetails}>
                                        <h4>{item.title}</h4>
                                        <p className={styles.itemMeta}>Size: {item.size} | Qty: {item.quantity}</p>
                                        <p className={styles.itemPrice}>₹{item.price * item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.summaryRow}>
                            <span>Subtotal</span>
                            <span>₹{subtotal}</span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span>Shipping</span>
                            <span>₹{shipping}</span>
                        </div>
                        <div className={`${styles.summaryRow} ${styles.total}`}>
                            <span>Total Amount</span>
                            <span>₹{total}</span>
                        </div>

                        <button 
                            className={styles.placeOrderBtn}
                            onClick={handlePlaceOrder}
                            disabled={isProcessing}
                        >
                            {isProcessing ? 'Processing Order...' : `Place Order (₹${total})`}
                        </button>
                        
                        <p style={{fontSize: '11px', color: '#999', marginTop: '15px', textAlign: 'center'}}>
                            By placing your order, you agree to SakshamFashion's <br/> 
                            Terms and Conditions
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
