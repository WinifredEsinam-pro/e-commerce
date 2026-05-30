import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    price:{
        type:Number,
        required:true
    },
    productImage:{
        type:String,
    },

    quantity:{
        type:Number,
        required:true
    },
    status:{
type: Boolean,
default:true
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }


},{timestamps:true});

const productModel = mongoose.model('Product',productSchema);
export default productModel;
