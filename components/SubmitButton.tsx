'use client'

import { ProducttType } from "@/app/(storefront)/page";
import { CartContext, ItemType } from "@/context/CartContext";
import React, { useContext } from "react";
import { useFormStatus } from "react-dom";
import { text } from "stream/consumers";


type SubmitButtonProps = {
    text : string,
    data : ItemType

} & React.ComponentPropsWithRef<'button'>
export default function SubmitButton({text ,data , ...other } : SubmitButtonProps) {
    const status = useFormStatus();
    const context = useContext(CartContext);

    function handleSubmitForm(){
        context.addToCart(data);

    }
    return (
        <div>
            {
                status.pending? 'submitting....' : 
                <button type={'submit'} {...other} onClick={handleSubmitForm} >{text}</button>
            }
        </div>
    );
}