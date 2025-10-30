module.exports = (req, res, next) => {
    if (!req.session.user) {
        req.flash('error', 'You need to login first');
        return res.redirect('/');
    }
    
    if (!req.session.user.isAdmin) {
        req.flash('error', 'Access denied. Admin only.');
        return res.redirect('/shop');
    }
    
    next();
};
