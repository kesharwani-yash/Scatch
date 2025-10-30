const express = require('express');
const isLoggedIn = require('../middlewares/isLoggedin');
const router = express.Router();
const productModel = require('../models/product-model');
const {addToCart, getCart, updateQuantity, removeFromCart, clearCart, getCartCount} = require("../controllers/cartController");
const {getAccount, updateProfile, changePassword} = require('../controllers/accountController');

router.get("/", (req, res)=>{
    res.render("index.ejs");
})

router.get('/shop', isLoggedIn, async (req, res) => {
    try {
        let products = await productModel.find();
        res.render('shop', { products, user: req.session.user  });
    } catch (err) {
        console.error(err);
        req.flash('error', 'Could not load products');
        res.redirect('/');
    }
});

router.get('/cart', isLoggedIn, getCart);
router.get('/cart/count', isLoggedIn, getCartCount);
router.post('/cart/add', isLoggedIn, addToCart);
router.post('/cart/update', isLoggedIn, updateQuantity);
router.delete('/cart/remove/:productId', isLoggedIn, removeFromCart);
router.post('/cart/clear', isLoggedIn, clearCart);

router.get('/account', isLoggedIn, getAccount);
router.post('/account/update-profile', isLoggedIn, updateProfile);
router.post('/account/change-password', isLoggedIn, changePassword);

module.exports = router;