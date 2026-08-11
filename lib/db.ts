import mongoose from 'mongoose';


const MONGODB_URI = process.env.MONGODB_URI!;
async function  connectDb(){
    if(mongoose.connection.readyState >= 1){
        return;
    }
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDb connected successfully')
    
}
export default connectDb;