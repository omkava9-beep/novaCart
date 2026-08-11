import mongoose from "mongoose";


const ProductSchema = new  mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    description : {
        type :String,
        required: true
    },
    price : {
        type : Number,
        required : true,
        min: 0,
        validate: {
            validator: (value: number) => Number.isInteger(value),
            message: 'price must be stored in integer paise'
        }
    },
    stock : {
        type: Number,
        required:true,
    },
    category : {
        type :mongoose.Schema.Types.ObjectId,
        ref :"Category",
        required: true,
    },
    images : [
        String
    ],
    isActive : {
        type:Boolean,
        default : true
    }
},{
    timestamps:true
})

export default mongoose.models.Product || mongoose.model('Product' , ProductSchema);
