import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";


const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'your-fallback-secret') ;
const MAINTENANCE_MODE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE ==='true'
export async function proxy(request : NextRequest){
    const {pathname , searchParams} = request.nextUrl;
    if(MAINTENANCE_MODE && pathname !== '/maintenance'){
        return NextResponse.rewrite(
            new URL("/maintenance", request.url)
        );
    }
    const requestId = crypto.randomUUID();
    // const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
    // const isDevelopment = process.env.NODE_ENV === 'development';
    // const cspHeader = `
    //     default-src 'self';
    //     script-src 'self' 'nonce-${nonce}' 'strict-dynamic'  ${isDevelopment ? "'unsafe-eval'" : ""};
    //     style-src 'self' 'nonce-${nonce}';
    //     img-src 'self' blob: data:;
    //     font-src 'self';
    //     object-src 'none';
    //     base-uri 'self';
    //     form-action 'self';
    //     frame-ancestors 'none';
    //     upgrade-insecure-requests;
    // `.replace(/\s{2,}/g, ' ').trim();

    const requestHeader = new Headers(request.headers);
    requestHeader.set('x-request-id' , requestId);
    



    const response = NextResponse.next();

    response.headers.set('x-request-id' , requestId);
    // response.headers.set('x-nonce' , nonce);
    // response.headers.set('content-security-policy' , cspHeader);


    const isauthroute = pathname === '/auth';

    const token = request.cookies.get('token')?.value;
    
    if(!token){
        if(!isauthroute){
            const loginurl = new URL('/auth' , request.url)
            loginurl.searchParams.set('mode' ,'login');
            loginurl.searchParams.set('callbackUrl' ,pathname);
            return NextResponse.redirect(loginurl);
        }
        return response;
    }
    try{
        const {payload } = await jwtVerify(token , JWT_SECRET);
        if(payload){
            response.headers.set('x-user-id' , payload.id as string);
            response.headers.set('x-user-role' , payload.role as string);
        }
        if(isauthroute){
            return NextResponse.redirect(new URL('/' , request.url))
        }
        return response;
    }catch(e){
        console.error(e);
        if(!isauthroute){
            const errorUrl = new URL('/auth' , request.url);
            errorUrl.searchParams.set('mode','login');
            const loginRedirect = NextResponse.redirect(errorUrl);
            loginRedirect.cookies.delete('token');
            return loginRedirect;
        }

        return response;
    }

    
} 

export const config = {
    matcher : ['/console/:path*' , '/auth']
}