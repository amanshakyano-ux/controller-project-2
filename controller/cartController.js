const getCartById = (req,res)=>{
    res.send(`Fetching cart for user with ID: ${parseInt(req.params.id)}`)
}
const postCartById = (req,res)=>{
    res.send(`Adding product to cart for user with ID: ${parseInt(req.params.id)}`)
}

module.exports ={
    getCartById,postCartById
}