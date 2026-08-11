

import Link from "next/link";

import {  CartItems } from "./CartItems";




export default function ProductListSection() {
    return (
        <>
            <CartItems/>
            <Link href={'/cart/checkout'}>
            <div className=" flex justify-center items-center p-2 bg-white-500 shadow-2xsxl shadow-amber-900 bg-amber-100 rounded-2xl mt-2.5" >
                Checkout
            </div>
            </Link>
        </>
    );
}
