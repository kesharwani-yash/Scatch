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
    products:{
        type: Array,
        default: []
    },
    picture: String,
    gstin: String,
}) 

module.exports = mongoose.model("user", userSchema);