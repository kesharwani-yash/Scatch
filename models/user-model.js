const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        minLength: 3,
        trim: true,
    },
    email:{
        type: String,
    },
    password:{
        type: String,
    },
     phone: {
        type: String,
        trim: true
    },
    cart:[{
        product:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product',
        },
        quantity:{
            type: Number,
            default: 1,
            min: 1
        }
    }],
    isAdmin:{
        type: Boolean,
    },
    orders:{
        type: Array,
        default: []
    },
    contact: Number,
    picture: String
}) 

module.exports = mongoose.model("user", userSchema);