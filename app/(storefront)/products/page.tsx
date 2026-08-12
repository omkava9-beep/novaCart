

import ProductComponent from "@/components/Product";
import { getPublishedProducts } from "@/lib/get-products";

import { Suspense } from "react";
import { ProducttType } from "../page";




export type Product = {
    _id : any,
    name : string,
    description : string,
    price : number,
    stock : number,
    category : any , 
    images : string[],
    isActive : boolean
    
}
export async function getProductsData(){

    const products =getPublishedProducts();
    return products;
}


export async function ProductList({data } : {data : ProducttType[]}){


    return (
        <>
        {data.length === 0 ? (
            <div className="py-24 text-center border border-dashed border-neutral-300">
            <p className="text-sm text-neutral-500 uppercase tracking-widest">No products found</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {data.map((item) => (
                <ProductComponent key={item._id} product={item} edit={false} />
            ))}
            </div>
        )}
        </>
    )

}
export default async function ProductsPage() {

    let data   = await getPublishedProducts();

    return (   
        <div className="min-h-screen bg-white text-black px-6 py-12 md:px-12">
            <header className="mb-12 border-b border-black pb-6 flex justify-between items-baseline">
                <h1 className="text-3xl font-bold tracking-tighter uppercase">Catalog</h1>
                <p className="text-sm font-medium tracking-tight text-neutral-500">
                Available Items
                </p>
            </header>

            <ProductList data={data}></ProductList>;

        </div>

    );
}