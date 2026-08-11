
import { ProducttType } from "@/app/(storefront)/page";
import { getProductsData,ProductList,type Product } from "@/app/(storefront)/products/page";
import ProductComponent from "@/components/Product";

import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";


export default async function EditProducts() {

    const role = (await headers()).get('x-user-role');
    if(role !== 'admin'){
        return redirect('/console');
    }
    const data :ProducttType[] = await getProductsData();

    return (
        <div className=" bg-white p-3.5">

        <Suspense fallback={<p>Loadingg....</p>}>
            <div className="mb-5 bg-green-600 max-w-[200px] flex items-center justify-center py-2.5 px-1 rounded-b-2xl  hover:bg-green-400 shadow-2xl shadow-black">
                <Link href={'/console/add'} >Add Product ✚</Link>
            </div>
            {data.length === 0 ? (
                        <div className="py-24 text-center border border-dashed border-neutral-300">
                        <p className="text-sm text-neutral-500 uppercase tracking-widest">No products found</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                        {data.map((item) => (
                            <ProductComponent key={item._id} product={item} edit={true}/>
                        ))}
                        </div>
                    )}
        </Suspense>
        </div>
    );
}