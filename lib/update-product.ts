'use server'
import Product from "@/models/Product";
import connectDb from "./db";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireRole } from "./Auth";
import { redirect } from "next/navigation";
import { EditFormData } from "@/components/edit-form";

import { cookies, headers } from "next/headers";

export async function updateProduct(id : string , data  :FormData){
     await connectDb();
    const user  = await requireRole('admin')
    if(!user){
        return redirect('/');
    }
     console.log("iddddddd",id)
    console.log(data);

    const name = data.get('name');
    const description = data.get('description');
    const price = data.get('price');
    const stock = data.get('stock');
    const category =  data.get('category');
    const updatedDocument = await Product.findByIdAndUpdate(id , {
        $set: {
            name ,
            description,
            price,
            stock,
            category
        }
    },{
        new:true,
        runValidators : true
    });


    if(!updatedDocument){
        return {
            success : false,
            message : 'Product not found in the database'
        }
    }
    revalidatePath('/products');
    revalidateTag(`product-${id}`, 'max')
    return { success : true ,
        message : 'Mongoose document updated cleanly!'
    }
}

export async function createNewProduct(productData :EditFormData ){
    const name = productData.name;
    const description = productData.description;
    const price = Number(productData.price)
    const stock = Number(productData.stock);
    const category = productData.category
    if(!name.trim() || !description.trim() || !price || !stock || !category.trim()){
        return {
            message : 'please enter all the required values',
            success : false
        }
    }
    await connectDb();

    const user =await requireRole('admin');
    if(!user){
        return redirect('/');
    }
    const newUser = new Product({
        name : productData.name,
        description : productData.description ,
        price : Number(productData.price),
        stock : Number(productData.stock),
        category : productData.category,
    })

   const savedUser =  await newUser.save();
    revalidatePath('/console/products');
    revalidatePath('/products');
    revalidatePath('/');

    console.log('user created successfully');
    return{ 
        success:true
    }

    
}

export async function LogoutFunction(){
    (await cookies()).delete('token');

    redirect('/auth?mode=login')

}