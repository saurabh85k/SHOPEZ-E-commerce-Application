const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    image:String,
     stock: { type: Number, default: 0 }  // Ye line add karo
})

module.exports = mongoose.model("Product", productSchema)