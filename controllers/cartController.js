const userModel = require('../models/user-model');
const productModel = require('../models/product-model');

// Add product to cart
let addToCart = async (req, res) => {
    try {
        const { productId } = req.body;
        const userId = req.session.user.id;

        // Find user and product
        const user = await userModel.findById(userId);
        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({ 
                success: false,
                message: 'Product not found' 
            });
        }

        // Check if product already in cart
        const existingItem = user.cart.find(
            item => item.product.toString() === productId
        );

        if (existingItem) {
            // Increase quantity
            existingItem.quantity += 1;
        } else {
            // Add new item to cart
            user.cart.push({
                product: productId,
                quantity: 1
            });
        }

        await user.save();

        res.json({ 
            success: true,
            message: 'Product added to cart',
            cartCount: user.cart.length
        });

    } catch (err) {
        console.error('Add to cart error:', err);
        res.status(500).json({ 
            success: false,
            message: 'Server error',
            error: err.message 
        });
    }
};

// Get cart with populated product details
let getCart = async (req, res) => {
    try {
        const userId = req.session.user.id;

        const user = await userModel
            .findById(userId)
            .populate('cart.product');

        // Calculate totals
        let subtotal = 0;
        const cartItems = user.cart.map(item => {
            const price = item.product.discount > 0 
                ? item.product.price - item.product.discount 
                : item.product.price;
            const itemTotal = price * item.quantity;
            subtotal += itemTotal;
            return {
                ...item.toObject(),
                itemTotal
            };
        });

        const total = subtotal; // Add shipping, tax later

        res.render('cart', { 
            cartItems,
            subtotal,
            total
        });

    } catch (err) {
        console.error('Get cart error:', err);
        req.flash('error', 'Could not load cart');
        res.redirect('/shop');
    }
};

// Update cart item quantity
let updateQuantity = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.session.user.id;

        const user = await userModel.findById(userId);
        const cartItem = user.cart.find(
            item => item.product.toString() === productId
        );

        if (!cartItem) {
            return res.status(404).json({ 
                success: false,
                message: 'Item not in cart' 
            });
        }

        if (quantity <= 0) {
            // Remove item if quantity is 0
            user.cart = user.cart.filter(
                item => item.product.toString() !== productId
            );
        } else {
            cartItem.quantity = quantity;
        }

        await user.save();

        res.json({ 
            success: true,
            message: 'Cart updated',
            cartCount: user.cart.length
        });

    } catch (err) {
        console.error('Update quantity error:', err);
        res.status(500).json({ 
            success: false,
            message: 'Server error' 
        });
    }
};

// Remove item from cart
let removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params;
        const userId = req.session.user.id;

        const user = await userModel.findById(userId);
        user.cart = user.cart.filter(
            item => item.product.toString() !== productId
        );

        await user.save();

        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
            res.json({ 
                success: true,
                message: 'Item removed from cart' 
            });
        } else {
            req.flash('success', 'Item removed from cart');
            res.redirect('/cart');
        }

    } catch (err) {
        console.error('Remove from cart error:', err);
        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
            res.status(500).json({ 
                success: false,
                message: 'Could not remove item' 
            });
        } else {
            req.flash('error', 'Could not remove item');
            res.redirect('/cart');
        }
    }
};

// Clear entire cart
let clearCart = async (req, res) => {
    try {
        const userId = req.session.user.id;

        await userModel.findByIdAndUpdate(userId, { cart: [] });

        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
            res.json({ 
                success: true,
                message: 'Cart cleared' 
            });
        } else {
            req.flash('success', 'Cart cleared');
            res.redirect('/cart');
        }

    } catch (err) {
        console.error('Clear cart error:', err);
        if (req.xhr || req.headers.accept.indexOf('json') > -1) {
            res.status(500).json({ 
                success: false,
                message: 'Could not clear cart' 
            });
        } else {
            req.flash('error', 'Could not clear cart');
            res.redirect('/cart');
        }
    }
};


let getCartCount = async (req, res) => {
    try {
        if (!req.session.user || !req.session.user.id) {
            return res.json({ success: true, count: 0 });
        }
        
        const userId = req.session.user.id;
        const user = await userModel.findById(userId);
        
        const count = user && user.cart ? user.cart.length : 0;
        
        res.json({ success: true, count });
    } catch (err) {
        console.error('Get cart count error:', err);
        res.json({ success: false, count: 0 });
    }
};


module.exports = {addToCart, getCart, updateQuantity, removeFromCart, clearCart, getCartCount}