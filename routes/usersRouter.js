const express = require('express');
const router = express.Router();
const {registerUser, loginUser, logoutUser} = require("../controllers/authController");
const {validateRegister, validateLogin} = require("../middlewares/validator");

router.get('/', (req, res)=>{
    res.send("User");
});

router.post("/register", validateRegister,registerUser);
router.post("/login", validateLogin, loginUser);
router.get("/logout", logoutUser)

module.exports = router;
