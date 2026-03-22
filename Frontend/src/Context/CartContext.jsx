import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import axiosClient from '../api/axiosClient';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const { user } = useAuth();

    // Load cart from localStorage on mount (for guests)
    useEffect(() => {
        const savedCart = localStorage.getItem('sf_cart');
        if (savedCart && !user) {
            setCart(JSON.parse(savedCart));
        }
    }, [user]);

    // Helper to normalize cart items (ensure they have a 'price' field)
    const normalizeCart = (items) => {
        return items.map(item => ({
            ...item,
            price: item.price || item.discountedPrice || item.originalPrice
        }));
    };

    // Save guest cart to localStorage
    useEffect(() => {
        if (!user && cart.length > 0) {
            localStorage.setItem('sf_cart', JSON.stringify(cart));
        }
    }, [cart, user]);

    // Fetch or Sync cart when user logs in
    useEffect(() => {
        const handleAuthChange = async () => {
            if (user) {
                const guestItems = JSON.parse(localStorage.getItem('sf_cart') || '[]');
                
                try {
                    if (guestItems.length > 0) {
                        // Sync guest items to server
                        const res = await axiosClient.post('/cart/sync', { guestItems });
                        setCart(normalizeCart(res.data.items || []));
                        localStorage.removeItem('sf_cart');
                        toast.info('Guest cart merged with your account');
                    } else {
                        // Fetch user cart from server
                        const res = await axiosClient.get('/cart');
                        setCart(normalizeCart(res.data.items || []));
                    }
                } catch (error) {
                    console.error("Error handling cart auth change", error);
                }
            } else {
                const savedCart = localStorage.getItem('sf_cart');
                if (savedCart) {
                    setCart(normalizeCart(JSON.parse(savedCart)));
                } else {
                    setCart([]);
                }
            }
        };

        handleAuthChange();
    }, [user]);

    const addToCart = async (product, size, quantity = 1) => {
        // Normalize product for cart consistency (ensure 'price' exists)
        const cartItem = {
            ...product,
            price: product.discountedPrice || product.price || product.originalPrice
        };

        // Check available stock
        const sizeInfo = product.sizeStock?.find(s => s.size === size);
        const availableStock = sizeInfo ? sizeInfo.stock : 0;

        // Find existing quantity in cart
        const existingItem = cart.find(item =>
            (item._id === cartItem._id) && item.size === size
        );
        const currentQuantity = existingItem ? existingItem.quantity : 0;

        if (currentQuantity + quantity > availableStock) {
            toast.error(`Sorry, only ${availableStock} items in stock for size ${size}`);
            return;
        }

        // Optimistic update for UI responsiveness
        setCart(prev => {
            if (existingItem) {
                return prev.map(item =>
                    (item._id === cartItem._id) && item.size === size
                        ? { ...item, quantity: currentQuantity + quantity }
                        : item
                );
            } else {
                return [...prev, { ...cartItem, size, quantity }];
            }
        });

        if (user) {
            try {
                await axiosClient.post('/cart/add', { product: product._id || product, size, quantity });
            } catch (error) {
                console.error("Error adding to server cart", error);
                // In a real app, you might want to rollback the optimistic update here
            }
        }
        toast.success('Item added to cart');
    };

    const removeFromCart = async (productId, size) => {
        setCart(prev => prev.filter(item =>
            !(item._id === productId && item.size === size)
        ));

        if (user) {
            try {
                await axiosClient.delete('/cart/remove', { data: { productId, size } });
            } catch (error) {
                console.error("Error removing from server cart", error);
            }
        }
        toast.success('Item removed from cart');
    };

    const updateQuantity = async (productId, size, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId, size);
            return;
        }

        const existingItem = cart.find(item => item._id === productId && item.size === size);
        if (existingItem) {
            if (quantity > existingItem.quantity) {
                const sizeInfo = existingItem.sizeStock?.find(s => s.size === size);
                const availableStock = sizeInfo ? sizeInfo.stock : 999; // Fallback if no stock info
                
                if (quantity > availableStock) {
                    toast.error(`Only ${availableStock} items available in this size`);
                    return;
                }
            }
        }

        setCart(prev => prev.map(item =>
            (item._id === productId) && item.size === size
                ? { ...item, quantity }
                : item
        ));

        if (user) {
            try {
                await axiosClient.put('/cart/update', { productId, size, quantity });
            } catch (error) {
                console.error("Error updating server cart quantity", error);
            }
        }
    };

    const clearCart = async () => {
        setCart([]);
        if (user) {
            try {
                await axiosClient.delete('/cart/clear');
            } catch (error) {
                console.error("Error clearing server cart", error);
            }
        } else {
            localStorage.removeItem('sf_cart');
        }
    };

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            cartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};
