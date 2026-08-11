"use client";

import { CartContext } from "@/context/CartContext";
import Link from "next/link";
import { useContext } from "react";
import { FaCartArrowDown } from "react-icons/fa";

export default function CartStatus() {
  const ctx = useContext(CartContext);
  const length = ctx?.count || 0; 

  return (
    <div className="relative inline-block p-2">

      <Link 
        href="/cart" 
        className="text-gray-700 hover:text-amber-500 transition-colors duration-200 block"
      >
        <FaCartArrowDown className="w-6 h-6" />
      </Link>


      {length > 0 && (
        <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 bg-amber-400 text-gray-900 text-xs font-bold rounded-full min-w-[20px] h-5 px-1 flex items-center justify-center shadow-sm border border-white pointer-events-none">
          {length}
        </div>
      )}
    </div>
  );
}
