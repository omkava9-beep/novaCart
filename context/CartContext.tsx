'use client'
import { ProducttType } from "@/app/(storefront)/page";

import React, { createContext, useState } from "react";


type CartContextType = {
    items : ItemType[] ,
    count : number,
    addToCart : (product : ItemType)=>void
    incrementHandler : (productId : string) =>void
    clearCart : ()=>void
}

export const CartContext= createContext<CartContextType>({
    items : [],
    count  : 0 ,
    addToCart : ()=>{},
    incrementHandler : ()=>{},
    clearCart : ()=>{}
})

export type ItemType = {
      _id: string;
      name: string;
      price: number;
      stock: number;
      images?: string[];
      quantity : number

}
export function CartContextProvider({children} : {children : React.ReactNode}){
    const [cart , setCart] = useState<{
        items : ItemType[];
        count : number
    }>({
        items : [],
        count : 0
    });

    function addToCart(product : ItemType){
        console.log(product)
        setCart((prev)=>{
            const index = prev.items.findIndex((item)=>{
                return item._id === product._id;
            })
            if(index >= 0){
                const items =  prev.items.map((item)=>{
                    if(item._id === product._id){
                        return {
                                ...item,
                                quantity : item.quantity +  1
                        }
                        
                    }
                    return item
                })
                console.log({
                    items : items,
                    count : prev.count
                })

                return {
                    items : items,
                    count : prev.count
                }
            }
            console.log({
                items : [...prev.items , product],
                count : prev.count+ 1
            })
            return {
                items : [...prev.items , product],
                count : prev.count+ 1
            }
    
        })
    }
    function incrementHandler(productId : string){
        setCart((prev)=>{
            const items =  prev.items.map((item)=>{
                if(item._id === productId){
                    return {
                            ...item,
                            quantity : item.quantity +  1
                    }
                    
                }
                return item
            })
            console.log({
                items : items,
                count : prev.count
            })

            return {
                items : items,
                count : prev.count
            }
            
    
        })
    }

    function clearCart(){
        setCart((prev)=>{
            return {
                ...prev,
                items : [],
                count : 0
            }
        })
    }

    let value  = {
        items : cart.items  ,
        count : cart.count, 
        addToCart,
        incrementHandler,
        clearCart 
    };
    // if(cart?.items && cart?.count){
    //     value = {
    //         items : cart.items,
    //         count : cart.count,
    //         addToCart : addToCart
    //     }
    // }else{
//     value = {
    //         items : cart.items,
    //         count : 0 ,
    //         addToCart:addToCart
    //     }
    // }

    

    return <CartContext.Provider value={value}>
        {children}
    </CartContext.Provider>

}