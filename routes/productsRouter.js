const express = require('express');
const router = express.Router();
const upload = require("../config/multer-config")
const productModel = require("../models/product-model");
const createProduct = require('../controllers/productController');

router.get('/', (req, res) => {
  res.send("User");
});

router.post('/create', upload.single('image'), createProduct);

module.exports = router;
