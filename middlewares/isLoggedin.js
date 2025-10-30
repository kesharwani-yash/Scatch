module.exports = function(req, res, next) {
    // Check if user session exists
    if (!req.session.user) {
        req.flash('error', 'You need to login first!');
        return res.redirect('/');
    }
    next();
};