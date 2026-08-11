import type{ Product as ProductType } from "@/app/(storefront)/products/page";
import connectDb from "@/lib/db";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function GET(request : Request , {params } : {params : Promise<{id : string}>}){
    const {id} = await params;
    await connectDb()
    const item : ProductType  | null = await Product.findOne({_id : id})!;
    if(!item){
        return NextResponse.json({
            message: ' can not find the following item'
        },{
            status:404
        })
    }
    console.log('runnnnnnnn')
    return NextResponse.json(item);
}