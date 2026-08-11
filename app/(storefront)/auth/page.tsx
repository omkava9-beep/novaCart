import { Form } from "@/components/Form";
import { notFound } from "next/navigation";
import { Suspense } from "react";


export default async function Login({searchParams} : {searchParams : Promise<{mode : 'login' | 'signup' | undefined }>}) {

    const params =  await searchParams;  
    const mode = params.mode
    if(mode === undefined){
        notFound();
    }
    return (
        <Suspense fallback={<p>Loadinggggg...</p>}>
            <Form mode={mode}/>
        </Suspense>
    );
}
