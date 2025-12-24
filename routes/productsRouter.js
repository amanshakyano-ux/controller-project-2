const express = require("express")
const router = express.Router()

const productsController = require("../controller/productController.js")

router.get("/",productsController.getProduct)
router.get("/:id",productsController.getProductById)
router.post("/",productsController.postProduct)

module.exports = router;
