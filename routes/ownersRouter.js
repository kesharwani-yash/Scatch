const express = require('express');
const isLoggedin = require('../middlewares/isLoggedin');
const isAdmin = require('../middlewares/isAdmin');
const router = express.Router();

router.get('/', (req, res)=>{
    res.send("Owner");
});

router.get("/admin", isAdmin ,(req, res)=>{
    res.render("adminPanel");
})

module.exports = router;
