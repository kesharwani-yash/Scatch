const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");

let getAccount = async (req, res) => {
    try {
        const userId = req.session.user.id;
        const user = await userModel.findById(userId).select('-password');
        
        res.render('account', { 
            user,
            activeTab: 'profile'
        });
    } catch (err) {
        console.error('Get account error:', err);
        req.flash('error', 'Could not load account');
        res.redirect('/shop');
    }
};

let updateProfile = async (req, res) => {
    try {
        const userId = req.session.user.id;
        const { fullname, email, phone } = req.body;
        
        // Check if email already exists (for other users)
        const existingUser = await userModel.findOne({ 
            email, 
            _id: { $ne: userId } 
        });
        
        if (existingUser) {
            req.flash('error', 'Email already in use');
            return res.redirect('/account');
        }
        
        await userModel.findByIdAndUpdate(userId, {
            fullname,
            email,
            phone
        });
        
        // Update session
        req.session.user.fullname = fullname;
        req.session.user.email = email;
        
        req.flash('success', 'Profile updated successfully');
        res.redirect('/account');
        
    } catch (err) {
        console.error('Update profile error:', err);
        req.flash('error', 'Could not update profile');
        res.redirect('/account');
    }
};

let changePassword = async (req, res) => {
    try {
        const userId = req.session.user.id;
        const { currentPassword, newPassword, confirmPassword } = req.body;
        
        // Validate passwords
        if (newPassword !== confirmPassword) {
            req.flash('error', 'New passwords do not match');
            return res.redirect('/account');
        }
        
        if (newPassword.length < 6) {
            req.flash('error', 'Password must be at least 6 characters');
            return res.redirect('/account');
        }
        
        // Get user
        const user = await userModel.findById(userId);
        
        // Verify current password
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            req.flash('error', 'Current password is incorrect');
            return res.redirect('/account');
        }
        
        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        
        // Update password
        user.password = hashedPassword;
        await user.save();
        
        req.flash('success', 'Password changed successfully');
        res.redirect('/account');
        
    } catch (err) {
        console.error('Change password error:', err);
        req.flash('error', 'Could not change password');
        res.redirect('/account');
    }
};

module.exports = { getAccount, updateProfile, changePassword };