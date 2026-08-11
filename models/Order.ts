import mongoose from "mongoose";



const OrderSchema = new  mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        required: true,
        ref : "User"
    },
    status : {
        type : String ,
        enum:[
            'pending' ,
            'confirmed',
            
            'shipped',
            'delivered',
            'cancelled'
        ],
        default: 'pending',
    },
    totalAmount : {
        type: Number,
        required : true,
        min: 0,
        validate: {
            validator: (value: number) => Number.isInteger(value),
            message: 'totalAmount must be stored in integer paise'
        }
    },
    shippingAddress : {
        street : String,
        city : String ,
        state : String,
        pincode : String
    },
    
},{
    timestamps : true
})

export default mongoose.models.Order || mongoose.model('Order' , OrderSchema);
