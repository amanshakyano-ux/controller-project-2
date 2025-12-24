const express = require("express")

const app = express();
const userRoutes = require("./routes/usersRouter.js")
const productsRoutes = require("./routes/productsRouter.js")
const cartRoutes = require("./routes/cartRouter.js")


app.use("/users",userRoutes)
app.use("/products",productsRoutes)
app.use("/cart",cartRoutes)

app.use((req,res)=>{
    res.status(404).send("Page Not Found")
})
const port = 3000;

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})