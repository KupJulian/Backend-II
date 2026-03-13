import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    price: {
        type: Number,
        required: true
    },
    stock: {
        type: Number,
        default: 0
    },
    category: {
        type: String
    },
    status: {
        type: Boolean,
        default: true
    },
    owner: {
        type: String,
        default: "admin"
    }
})

const ProductModel = mongoose.model("products", productSchema)

export default ProductModel