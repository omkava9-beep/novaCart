import connectDb from "@/lib/db";
import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";

export async function GET(request : Request){

    (await cookies()).delete('token');
    (await headers()).delete('x-user-id');
    (await headers()).delete('x-user-role');

    revalidatePath('/**');
    return Response.json({
        success: true
        
    } ,{
        status:200
    })


}