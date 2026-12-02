const express = require('express')
const{createproducts,bulkproducts,fetchallproducts,fetchproduct,fetchproductsbylimit,updateproduct,deleteproduct}=require('../controllers/productcontroller')
const router = express.Router()
router.post('/products',createproducts)
router.post('/bulkproducts',bulkproducts)
router.get('/products',fetchallproducts)
router.get('/product',fetchproduct)
router.get('/productbylimit',fetchproductsbylimit)
router.patch('/product/:id',updateproduct)
router.delete('/product/:id',deleteproduct)

module.exports = router

