const userModel = require('../models/user-model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async function(req, res){
    try{
        
        let {fullname, email, password} = req.body;

        let existingUser = await userModel.findOne({ email });
        if (existingUser) {
            req.flash('error', 'User already exists!');
            return res.redirect('/');
        }
        
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

         let user = await userModel.create({
            fullname,
            email,
            password: hashedPassword
        });
        
        req.session.user = {
            id: user._id,
            email: user.email,
            fullname: user.fullname
        };

        req.flash('success', 'Account created successfully! Welcome to Scatch!');
        res.redirect('/shop');
        
    }catch(err){
        req.flash('error', 'Something went wrong. Please try again.');
        res.redirect('/');
    }
}

const loginUser = async function(req, res){
    try{
        
        let { email, password } = req.body;
        
        let user = await userModel.findOne({email});
        
        if(!user){
            req.flash('error', 'Email or Password is incorrect!');
            return res.redirect('/');
        }
        
        let isMatch = await bcrypt.compare(password, user.password);
        
        if(!isMatch){
            req.flash('error', 'Email or Password is incorrect!');
            return res.redirect('/');
        }

        // Generate JWT token
        req.session.user = {
            id: user._id,
            email: user.email,
            fullname: user.fullname
        };

        req.flash('success', `Welcome back, ${user.fullname}!`);
        res.redirect('/shop');


    }catch(err){
        console.error("Login error:", err);
        req.flash('error', 'Something went wrong. Please try again.');
        res.redirect('/');
    }
}

const logoutUser = function(req, res){
    req.session.destroy((err)=>{
        if(err){
            console.error('Logout error:', err);
            req.flash('error', 'Could not log out. Please try again.');
            return res.redirect('/shop');
        }
        res.clearCookie('connect.sid'); // Clear session cookie
        res.redirect('/');
    })
}

module.exports = {registerUser, loginUser, logoutUser};