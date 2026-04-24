const mongoose = require("mongoose")

const CartSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true 
    },
    price : {
        type : Number,
        required : true 
    },
    category : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    image : {
        type : String
    }
})

const Product = mongoose.model("Products", ProductSchema)
module.exports = Product