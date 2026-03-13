const Cart = require("../Models/cartModel");

// Helper to format cart items for frontend
const formatCartResponse = (cart) => {
    if (!cart) return { items: [] };
    return {
        _id: cart._id,
        user: cart.user,
        items: cart.items.map(item => {
            if (item.product && item.product._id) {
                return {
                    ...item.product.toObject(),
                    size: item.size,
                    quantity: item.quantity
                };
            }
            return item;
        })
    };
};

// @desc Get current user's cart
const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
        if (!cart) {
            return res.json({ items: [] });
        }
        res.json(formatCartResponse(cart));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching cart" });
    }
};

// @desc Add item to cart
const addToCart = async (req, res) => {
    try {
        const { product, size, quantity } = req.body;
        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = new Cart({ user: req.user.id, items: [{ product, size, quantity }] });
        } else {
            const itemIndex = cart.items.findIndex(item => 
                item.product.toString() === (product._id || product) && item.size === size
            );

            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({ product, size, quantity });
            }
        }

        await cart.save();
        await cart.populate('items.product');
        res.json(formatCartResponse(cart));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error adding to cart" });
    }
};

// @desc Remove item from cart
const removeFromCart = async (req, res) => {
    try {
        const { productId, size } = req.body;
        const cart = await Cart.findOneAndUpdate(
            { user: req.user.id },
            { $pull: { items: { product: productId, size } } },
            { new: true }
        ).populate('items.product');
        res.json(formatCartResponse(cart));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error removing from cart" });
    }
};

// @desc Update item quantity
const updateQuantity = async (req, res) => {
    try {
        const { productId, size, quantity } = req.body;
        const cart = await Cart.findOneAndUpdate(
            { user: req.user.id, 'items.product': productId, 'items.size': size },
            { $set: { 'items.$.quantity': quantity } },
            { new: true }
        ).populate('items.product');
        res.json(formatCartResponse(cart));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating quantity" });
    }
};

// @desc Sync guest cart with user cart
const syncCart = async (req, res) => {
    try {
        const { guestItems } = req.body;
        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = new Cart({ user: req.user.id, items: guestItems.map(item => ({ product: item._id, size: item.size, quantity: item.quantity })) });
        } else {
            guestItems.forEach(guestItem => {
                const itemIndex = cart.items.findIndex(item => 
                    item.product.toString() === (guestItem._id || guestItem.product) && item.size === guestItem.size
                );

                if (itemIndex > -1) {
                    cart.items[itemIndex].quantity += guestItem.quantity;
                } else {
                    cart.items.push({ product: guestItem._id || guestItem.product, size: guestItem.size, quantity: guestItem.quantity });
                }
            });
        }

        await cart.save();
        await cart.populate('items.product');
        res.json(formatCartResponse(cart));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error syncing cart" });
    }
};

// @desc Clear cart
const clearCart = async (req, res) => {
    try {
        const cart = await Cart.findOneAndUpdate(
            { user: req.user.id },
            { $set: { items: [] } },
            { new: true }
        );
        res.json(formatCartResponse(cart));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error clearing cart" });
    }
};

module.exports = { 
    getCart, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    syncCart, 
    clearCart 
};