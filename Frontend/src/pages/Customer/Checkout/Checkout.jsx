import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Checkout.module.css';
import { FiMapPin, FiCreditCard, FiSmartphone, FiDollarSign, FiShoppingBag, FiCheck, FiEdit2 } from 'react-icons/fi';
import { useCart } from '../../../hooks/useCart';
import { useAuth } from '../../../hooks/useAuth';
import axiosClient from '../../../api/axiosClient';
import { toast } from 'react-toastify';

function Checkout() {
    const { cart, clearCart, cartCount } = useCart();
    const { user, setUser } = useAuth();
    const navigate = useNavigate();
    
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('COD');

    const savedAddresses = user?.addresses || [];
    const defaultAddr = savedAddresses.find(a => a.isDefault) || savedAddresses[0];
    
    const [selectedAddressId, setSelectedAddressId] = useState(defaultAddr?._id || null);
    const [useNewAddress, setUseNewAddress] = useState(savedAddresses.length === 0);
    const [newAddress, setNewAddress] = useState(user?.address || '');

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 99 : 0;
    const total = subtotal + shipping;

    useEffect(() => {
        if (cartCount === 0) {
            navigate('/cart');
        }
    }, [cartCount, navigate]);

    const getShippingAddressString = () => {
        if (useNewAddress) return newAddress.trim();
        const addr = savedAddresses.find(a => a._id === selectedAddressId);
        if (!addr) return '';
        return `${addr.address}, ${addr.city}, ${addr.state} - ${addr.zip}, ${addr.country}. Phone: ${addr.phone}`;
    };

    const handlePlaceOrder = async () => {
        const shippingAddress = getShippingAddressString();
        if (!shippingAddress) {
            toast.error("Please provide a delivery address");
            return;
        }

        try {
            setIsProcessing(true);

            const orderData = {
                items: cart.map(item => ({
                    product: item._id,
                    title: item.title,
                    price: item.price,
                    originalPrice: item.originalPrice || item.price,
                    size: item.size,
                    quantity: item.quantity,
                    image: item.images && item.images.length > 0 ? item.images[0] : ''
                })),
                totalAmount: total,
                shippingAddress,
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
                            <FiMapPin /> Delivery Address
                        </h2>
                        
                        {savedAddresses.length > 0 && !useNewAddress ? (
                            <div className={styles.savedAddressList}>
                                {savedAddresses.map(addr => (
                                    <div 
                                        key={addr._id} 
                                        className={`${styles.savedAddressCard} ${selectedAddressId === addr._id ? styles.selectedAddress : ''}`}
                                        onClick={() => setSelectedAddressId(addr._id)}
                                    >
                                        <div className={styles.radioCircle}>
                                            {selectedAddressId === addr._id && <FiCheck size={14} />}
                                        </div>
                                        <div className={styles.savedAddrInfo}>
                                            <div className={styles.savedAddrTop}>
                                                <span className={styles.savedAddrType}>{addr.type || 'Home'}</span>
                                                {addr.isDefault && <span className={styles.savedAddrDefault}>Default</span>}
                                            </div>
                                            <p className={styles.savedAddrText}>{addr.address}</p>
                                            <p className={styles.savedAddrText}>{addr.city}, {addr.state} - {addr.zip}</p>
                                            <p className={styles.savedAddrMeta}>📞 {addr.phone}</p>
                                        </div>
                                    </div>
                                ))}
                                <button 
                                    className={styles.useNewAddrBtn} 
                                    onClick={() => setUseNewAddress(true)}
                                >
                                    <FiEdit2 size={14} /> Use a different address
                                </button>
                            </div>
                        ) : (
                            <div>
                                <textarea 
                                    className={styles.addressInput}
                                    placeholder="Enter your full address (House No, Street, Landmark, City, State, Pincode)"
                                    value={newAddress}
                                    onChange={(e) => setNewAddress(e.target.value)}
                                    rows="4"
                                />
                                {savedAddresses.length > 0 && (
                                    <button 
                                        className={styles.useNewAddrBtn} 
                                        onClick={() => {
                                            setUseNewAddress(false);
                                            setSelectedAddressId(defaultAddr?._id || savedAddresses[0]?._id);
                                        }}
                                    >
                                        <FiMapPin size={14} /> Use a saved address
                                    </button>
                                )}
                            </div>
                        )}

                        <h2 className={styles.sectionTitle} style={{marginTop: '32px'}}>
                            <FiCreditCard /> Payment Method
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
                                <FiDollarSign style={{marginLeft: 'auto', color: '#10b981'}} />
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
                                <FiSmartphone style={{marginLeft: 'auto', color: '#6366f1'}} />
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
                                <FiCreditCard style={{marginLeft: 'auto', color: '#f59e0b'}} />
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
                                        <div className={styles.itemPricing}>
                                            <span className={styles.unitPrice}>₹{item.price?.toLocaleString()}</span>
                                            <span className={styles.itemTotal}>₹{(item.price * item.quantity).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.summaryRow}>
                            <span>Subtotal</span>
                            <span>₹{subtotal.toLocaleString()}</span>
                        </div>
                        <div className={styles.summaryRow}>
                            <span>Shipping</span>
                            <span>₹{shipping.toLocaleString()}</span>
                        </div>
                        <div className={`${styles.summaryRow} ${styles.total}`}>
                            <span>Total Amount</span>
                            <span>₹{total.toLocaleString()}</span>
                        </div>

                        <button 
                            className={styles.placeOrderBtn}
                            onClick={handlePlaceOrder}
                            disabled={isProcessing}
                        >
                            {isProcessing ? 'Processing Order...' : `Place Order (₹${total.toLocaleString()})`}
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
