import type { Product as ProductType } from "@/app/(storefront)/products/page";
import connectDb from "@/lib/db";
import Product from "@/models/Product";
import { NextRequest, NextResponse } from "next/server";



async function getData() {
    console.log("👉 CACHE MISS: Fetching products from database...");
    
    const products = await Product.find({});
    console.log('[products inside the api]',products)
    const sanitized = products.map((prod: any) => {
        // Convert the mongoose document to a plain object first
        const prodObj = prod.toObject(); 
        
        return {
            ...prodObj,
            _id: prodObj._id.toString(),
            category: prodObj.category,
            createdAt : prodObj.createdAt,
            updatedAt  : prodObj.updatedAt,
            __v : prodObj.__v
        };
    });
    
    return sanitized;
}


export async function GET(request : NextRequest) {
    try{
        await connectDb();
        await new Promise((resolve)=>setTimeout(resolve,1500));
        const products = await getData();
        return NextResponse.json(products ,
            {
                status: 200
            }
        )
    }catch(e){
        return NextResponse.json(
            {
                message: 'Failed to fetch products'
            },{
                status: 500
            }
        )
    }

}