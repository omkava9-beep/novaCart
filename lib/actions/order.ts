'use server'

import { ItemType } from "@/context/CartContext";
import { cookies, headers } from "next/headers";

type FormState = { 
        street : FormDataEntryValue | null,
        city :FormDataEntryValue | null,
        state : FormDataEntryValue | null,
        pincode : FormDataEntryValue| null
        error? : string
        success : boolean

} 

export async function actionFun(items : ItemType[],prev : FormState , formData : FormData) : Promise<FormState>{

    console.log('cart itemssss' , items);
    const street = (formData.get('street') as string) || '';
    const city = (formData.get('city') as string) || '';
    const stateName = (formData.get('state') as string) || '';
    const pincode = (formData.get('pincode') as string) || '';
    let error = '';

    if(!street.trim() || ! city.trim() || !stateName.trim() || !pincode.trim()){
        error = 'All fields are required';
    }

    if(error){
        return {
            street :'',
            city  :'',
            state : '',
            pincode : '',
            error: error,
            success : false

        }
    }

        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;


        console.log('cookiestore in action function' ,token);
        
    try{
        await fetch("http://localhost:3000/api/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(token ? { "Cookie": `token=${token}`} : {}),
            },
            body: JSON.stringify({
                address: {
                    street,
                    city,
                    state: stateName,
                    pincode,
                },
                cart : items
            }),
        });

        return {
            street,
            city,
            state: stateName,
            pincode,
            error: '',
            success : true
        };
    }catch(e){
        console.log('Order creation failed:' , e)
        return {
            street : '',
            city : '',
            state : '',
            pincode : '',
            error : 'Something went wrong in request, Try after sometime.',
            success:false
        }

    }
    }