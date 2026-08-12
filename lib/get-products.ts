'server-only'


import Product from "@/models/Product";
import { type Product as producttype} from "@/app/(storefront)/products/page";

import Category from "@/models/Category";
import connectDb from "@/lib/db";
import { cacheLife, unstable_cache } from "next/cache";



export const getPublishedProducts = unstable_cache(
 async function getPublishedProducts(){
    await connectDb();
    // const data = await Product.find({}).populate(
    //     'category'
    // ).lean();
    // const sanitized = data.map((prod: producttype) => {
    //     return {
    //         ...prod,
    //         _id :  String(prod._id),
    //         category: prod.category ? {
    //             ...prod.category ,
    //             _id : String(prod.category._id)
    //         } : null
    //     } 
    // });       

    const data : producttype[] = await Product.find({}).populate('category').lean();
    return JSON.parse(JSON.stringify(data));
} , ['landing-page-cache-key'] ,{
    tags:['landing-page'],
    revalidate: false
})

export const getCategories = unstable_cache(
  async function getCategories() {
    await connectDb();
    const data = await Category.find({}).lean();
    return data.map((cat: any) => ({
        ...cat,
        _id: cat._id.toString()
    }));
  },
  ['categories-static-key'],
  {
    revalidate: false // Forces static build output alignment
  }
);
