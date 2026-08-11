'use client'

import { LogoutFunction } from "@/lib/update-product";

export default function Logout() {
    async function handleclick(){
        localStorage.removeItem('x-user-id');
        localStorage.removeItem('x-user-role');
        await LogoutFunction();
    }
    return (
        <button onClick={handleclick}>
            LOGOUT
        </button>
    );
}