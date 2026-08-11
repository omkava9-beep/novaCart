import mongoose from "mongoose";



const OrderItemSchema = new  mongoose.Schema({
    order : {
        type : mongoose.Schema.Types.ObjectId,
        required: true,
        ref : "Order"
    },
    product : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : "Product",
        required : true
    },
    quantity: {
        type : Number,
        required: true,
        min: 1,
        validate: {
            validator: (value: number) => Number.isInteger(value),
            message: 'quantity must be an integer'
        }
    },
    price : {
        type: Number,
        required : true,
        min: 0,
        validate: {
            validator: (value: number) => Number.isInteger(value),
            message: 'price must be stored in integer paise'
        }
    },
    
},{
    timestamps : true
})

export default mongoose.models.OrderItem || mongoose.model('OrderItem' , OrderItemSchema);
