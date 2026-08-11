import { Login } from "@/lib/Auth";
import connectDb from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request : NextRequest ){
    try {   
        await connectDb();

        const {email , password} =await request.json()

        const resp = await Login(email , password);

        
        if(!resp.success){
            return NextResponse.json(resp, {
                status : 400
            })
        }

        return NextResponse.json(resp , {
            status :200
        })
        
    } catch (e) {
        return NextResponse.json({
            message: 'not ok'
        })
        
    }
}