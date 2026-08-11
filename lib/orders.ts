import Product from "@/models/Product";
import connectDb from "./db";
import Order from "@/models/Order";

export async function createProducts(orderData : any) {

    await connectDb();
    

}