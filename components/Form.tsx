'use client'
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { userAgent } from "next/server"

import { useActionState, useState } from "react"

 
type FormState = { 
    success : boolean , 
    message? : string
    user : {
        id: string ,
        role : 'admin' | 'staff' | 'customer'
    }
}
export function Form({mode} : {mode : 'signup' | 'login'}){
    const [error , setError] : [ {
        success : boolean,
        message : ''
    } , Function] = useState({
        success : true, 
        message : ''
    });
    const router = useRouter();
    const searchParams= useSearchParams();

    const [state  , actionFunction , pending] = useActionState(async function action(prev : FormState , formData : FormData){

        const email = formData.get('email');
        const password = formData.get('password');
        const callbackUrl = searchParams.get('callbackUrl') || '/console';
        let name ;
        if(mode === 'signup'){
            name = formData.get('name');
            const resp = await fetch('http://localhost:3000/api/auth/signup' , {
                method : 'POST',
                headers:{
                    'Content-Type' : 'application/json'
                },
                body :JSON.stringify(
                    {
                        name : name,
                        email : email,
                        password : password
                    }
                ) 
            })

            const data = await resp.json()
            if(!data || !data.success){
                setError(data);
            }



            return data;
        }
        else if(mode === 'login'){
            const resp = await fetch('http://localhost:3000/api/auth/login' , {
                method:  'POST',
                headers : {
                    'Content-Type' : 'application/json'
                },
                body:JSON.stringify({
                    email : email,
                    password : password
                })
            })  

            const data : FormState = await resp.json();
            if(!data || !data.success){
                setError(data);
            }
            if(data.success && data.user){
                localStorage.setItem("x-user-id",data.user.id);
                localStorage.setItem('x-user-role' , data.user.role);
                router.push(callbackUrl);
                router.refresh();
            }
            
            return data;

        }


        //continue from here Signup done and login pending...
        return {
            success : false ,
            message : 'something went wrong'
        }
    } , {
        success : false
    })
    return (
        <div className="min-h-screen bg-white text-black flex flex-col justify-center px-6 py-12 md:px-12">
            <div className="w-full max-w-sm mx-auto space-y-8">
                <div className="text-center md:text-left border-b border-black pb-6">
                    <h1 className="text-3xl font-bold tracking-tighter uppercase">
                        {mode === 'login' ? 'Login'  : 'Singup'}
                    </h1>
                    <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">
                        {mode === 'login' ? 'Welcome back to the collection' : 'Hey! lets begin!'}
                    </p>
                </div>

                <form className="space-y-6" action={actionFunction}>
                    {mode === 'signup'  && <div className="space-y-2">
                        <label 
                            htmlFor="name" 
                            className="block text-xs font-semibold uppercase tracking-widest text-neutral-500"
                        >
                            Name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            placeholder="John Peter Doe"
                            className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black placeholder-neutral-300 uppercase tracking-wider transition-colors duration-200"
                        />
                    </div>}
                    <div className="space-y-2">
                        <label 
                            htmlFor="email" 
                            className="block text-xs font-semibold uppercase tracking-widest text-neutral-500"
                        >
                            Email Address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            placeholder="NAME@DOMAIN.COM"
                            className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black placeholder-neutral-300 uppercase tracking-wider transition-colors duration-200"
                        />
                    </div>


                    <div className="space-y-2">
                        <div className="flex justify-between items-baseline">
                            <label 
                                htmlFor="password" 
                                className="block text-xs font-semibold uppercase tracking-widest text-neutral-500"
                            >
                                Password
                            </label>
                            {
                                mode === 'login' &&
                                <a 
                                    href="#" 
                                    className="text-[10px] uppercase tracking-widest text-neutral-400 hover:text-black transition-colors"
                                >
                                    Forgot?
                                </a>
                            }
                        </div>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            placeholder="••••••••"
                            className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black placeholder-neutral-300 transition-colors duration-200"
                        />
                    </div>
                    <div className="pt-2">
                        
                        <button  
                            type="submit"
                            className={`w-full bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-widest py-4 transition-colors duration-200 rounded-none ${pending? 'bg-gray-300' : ''}`}
                            disabled={pending ? true : false}

                        >
                            {
                                mode ==='login'? 
                                'Enter Catalog' : 'Singup'
                            }
                        </button>
                    </div>
                </form>
                {
                    error.success && <p>{error.message}</p>
                }
                <div className="text-center pt-4 border-t border-neutral-100">
                    {
                        mode === 'login' ?
                        <p className="text-xs uppercase tracking-widest text-neutral-400">
                            New client?{" "}
                            <Link href="/auth?mode=signup" className="text-black font-semibold underline underline-offset-4 hover:text-neutral-600 transition-colors">
                                Create Account
                            </Link>
                        </p>:
                        <p className="text-xs uppercase tracking-widest text-neutral-400">
                            Already have an account?{" "}
                            <Link href="/auth?mode=login" className="text-black font-semibold underline underline-offset-4 hover:text-neutral-600 transition-colors">
                                Login
                            </Link>
                        </p>
                    }
                </div>
            </div>
        </div>
    )

}