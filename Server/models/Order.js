const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
    userId:String,
    products:Array,
    address:String,
    payment:String
})

module.exports = mongoose.model("Order", orderSchema)