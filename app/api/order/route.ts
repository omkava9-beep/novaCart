'server-only'
import { ItemType } from "@/context/CartContext";
import connectDb from "@/lib/db";
import Order from "@/models/Order";
import OrderItem from "@/models/OrderItem";
import Product from "@/models/Product";
import User from "@/models/User";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    await connectDb();

    const JWT_SECRET = new TextEncoder().encode(
        process.env.JWT_SECRET || "your-fallback-secret"
    );

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    console.log("TOKEN:", token);

    if (!token) {
        return NextResponse.json(
            {
                error: "Unauthorized",
            },
            {
                status: 401,
            }
        );
    }

    const { payload } = await jwtVerify(token, JWT_SECRET);

    console.log("PAYLOAD:", payload);

    const requestBody = await request.json();
    const totalAmount = requestBody.cart.reduce((acc : number ,val : ItemType)=>{
        acc = acc + (val.price * val.quantity);
        return acc;
    } , 0)
    

    console.log("REQUEST:", requestBody);
    console.log('totalAmount' , totalAmount)
    const newOrder = await Order.create({
        user : payload.id ,
        totalAmount :totalAmount,
        shippingAddress : requestBody.address,
    })  

    console.log('newcreatedORder' , newOrder)

    requestBody.cart.forEach(async(cartItem : ItemType) => {
        await OrderItem.create({
            order : newOrder._id,
            product : cartItem._id,
            quantity :cartItem.quantity,
            price : cartItem.price
       })
    });

    return NextResponse.json(
        {
            message: "Successful",
        },
        {
            status: 200,
        }
    );
}

export async function GET(request : Request){
    await connectDb();
    const orders = await Order.find({}).populate('user').lean();
    const data = JSON.parse(JSON.stringify(orders));
    return NextResponse.json(data, {
        status : 200
    });
}