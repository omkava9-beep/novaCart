'use client'

import Link from "next/link";

import CartStatus from "./cartStatus";
import Logout from "./Logout";
import { useEffect, useState } from "react";


export default function NavBar() {
  const [id , setId ]= useState<string| null>(null);
  const [role , setRole ]= useState<string| null>(null);
  

  useEffect(()=>{
    setId(localStorage.getItem('x-user-id'));
    setRole(localStorage.getItem('x-user-role'));
  })

  const isAuthenticated = !!id;

  return (
    <nav className="flex items-center justify-between bg-black text-white">
      <Link href="/" className="font-bold text-4xl m-3">
        NovaCart
      </Link>

      <div className="flex items-center gap-5 mr-7 text-2xl">
        <Link href="/products">Products</Link>
        <Link href="/collections">Collections</Link>
        <CartStatus />

        {isAuthenticated ? (
          <>
            <Link href="/console">Console</Link>
            <Logout />
          </>
        ) : (
          <>
            <Link href="/auth?mode=login">Login</Link>
            <Link href="/auth?mode=signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

