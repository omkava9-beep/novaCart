import { Signup } from "@/lib/Auth";
import connectDb from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request : Request) {
    await connectDb();

    const body = await request.json();

    const {name , email , password} = body;
    const resp =await Signup(name , email , password);

    if(!resp.success){
        NextResponse.json(resp,{
            status:400
        })
    }

    return NextResponse.json({
        success : true,
        message : resp.message
    },{
        status : 200
    })

}