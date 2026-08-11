import {type Product } from "@/app/(storefront)/products/page";
import { EditForm } from "@/components/edit-form";
import connectDb from "@/lib/db";
import { getCategories } from "@/lib/get-products";

export default async function Page({params} : {params : Promise<{id : string}> }) {
    const {id} = await params;


    const resp = await fetch(`http://localhost:3000/api/products/${id}`);
    const data : Product= await resp.json();

    const formData = {
        name : data.name,
        description : data.description ,
        price : String(data.price),
        stock : String( data.stock),
        category : data.category._id
    }
   

    const categories = await getCategories();


    return (
        <div >
            <EditForm categories={categories} formDat={formData} id ={id}/>
        </div>
    );
}
