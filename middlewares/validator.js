const { body, validationResult } = require('express-validator');

// Register validation
exports.validateRegister = [
    body('fullname')
        .trim()
        .isLength({ min: 3 })
        .withMessage('Full name must be at least 3 characters'),
    body('email')
        .trim()
        .isEmail()
        .withMessage('Please enter a valid email')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            req.flash('error', errors.array()[0].msg);
            return res.redirect('/');
        }
        next();
    }
];

// Login validation
exports.validateLogin = [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Please enter a valid email'),
    body('password')
        .notEmpty()
        .withMessage('Password is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            req.flash('error', errors.array()[0].msg);
            return res.redirect('/');
        }
        next();
    }
];

// Product validation
exports.validateProduct = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Product name is required'),
    body('price')
        .isNumeric()
        .withMessage('Price must be a number')
        .isFloat({ min: 0 })
        .withMessage('Price must be positive'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            req.flash('error', errors.array()[0].msg);
            return res.redirect('/owners/admin');
        }
        next();
    }
];
