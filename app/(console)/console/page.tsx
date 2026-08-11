import Admin from "@/components/Admin";
import { requireRole } from "@/lib/Auth";
import { headers } from "next/headers";
import Link from "next/link";

export default async function Consolepage() {
    try{
        const role = (await headers()).get('x-user-role')
        const id = (await headers()).get('x-user-id');

        return (

            <>{


                role === 'admin' ? <Admin/> : 
                role === 'staff' ? <>
                Staff Dashboard </>: 
                 <>customer dashboard</>
            }
            </>
        );

    }catch(e){
        if(e instanceof Error){
            return <h1>401 UnAuthorized</h1>
        }

    }
}