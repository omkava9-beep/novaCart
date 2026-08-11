'use client';


import { createNewProduct, updateProduct } from "@/lib/update-product";


import { redirect } from "next/navigation";

import React, { ChangeEvent, startTransition, useState } from "react";

export type CategoryName = {
    _id : string,
    name : string,
    description  : string ,
    price : number ,
    stock  : number,
    category : string,
    images : string[],
    isActive : boolean
}

export type EditFormData = {
    name : string,
description: string,
    price : string ,
    stock : string,
    category : string
}
export function EditForm({categories , formDat  ,id} : {categories : CategoryName[] , id: string , formDat :EditFormData }){
    const [message , setMessage] = useState('');


    const [formData , setFormData] = useState({
        name : formDat.name,
        description : formDat.description,
        price : formDat.price,
        stock : formDat.stock,
        category : formDat.category,
    } )


    const  handleSubmit = async(e : React.SubmitEvent<HTMLFormElement>)=>{

        e.preventDefault();
        if(!id){
            try{
                startTransition(async()=>{
                    const resp = await createNewProduct(formData);
                    console.log(resp.success)
                    setFormData({
                        name : '',
                        description:'',
                        price:'',
                        stock : '',
                        category:''
                    })
                    if(!resp.success && resp.message){
                        setMessage(resp.message);
                    }
                    if(resp.success){
                        return redirect('/products');

                    }

                    
                })
            }catch(e){
                setMessage('something went wrong while creating user');

            }
            

        }else{
            console.log('Submitted Data :-');
            const dataToSend = new FormData();
    
            Object.entries(formData).forEach(([key, value])=>dataToSend.append(key,String(value)))
            
            startTransition(async ()=>{
                await updateProduct(String(id) , dataToSend);
                return redirect('/products');
            })
        }

    }

    function handleChange(e : ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>){
        const {name ,value } = e.target;
        setFormData((prevData)=>{
            console.log({
                ...prevData,
                [name] : value
            })
            return {
                ...prevData,
                [name] : value
            }
        })
    }
    return(
        <div className="w-full max-w-xl mx-auto bg-white p-8 border border-black">
            {/* Structural Form Header */}
            <div className="border-b border-black pb-4 mb-6">
                <h2 className="text-xl font-bold tracking-tighter uppercase">
                    Add New Product
                </h2>
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 mt-1">
                    Inventory Catalogue Integration
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 text-black">
                {/* Name Input Group */}
                <div className="flex flex-col space-y-1.5">
                    <label 
                        htmlFor="name" 
                        className="text-xs font-bold uppercase tracking-widest text-neutral-500"
                    >
                        Product Name
                    </label>
                    <input 
                        type="text" 
                        name="name" 
                        id="name"
                        onChange={handleChange}
                        placeholder="E.G. MINIMALIST LEATHER JACKET"
                        value={formData.name}
                        className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black placeholder-neutral-300 uppercase tracking-wider transition-colors duration-200"
                    />
                </div>

                {/* Description Input Group */}
                <div className="flex flex-col space-y-1.5">
                    <label 
                        htmlFor="description" 
                        className="text-xs font-bold uppercase tracking-widest text-neutral-500"
                    >
                        Description
                    </label>
                    <input 
                        type="text" 
                        name="description" 
                        id="description" 
                        value={formData.description
                        }
                        onChange={handleChange} 
                        placeholder="ENTER DETAILED ITEM SPECIFICATIONS..."
                        className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black placeholder-neutral-300 uppercase tracking-wider transition-colors duration-200"
                    />
                </div>

                {/* Numerical Grid Layout (Price and Stock) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Price Input Group */}
                    <div className="flex flex-col space-y-1.5">
                        <label 
                            htmlFor="price" 
                            className="text-xs font-bold uppercase tracking-widest text-neutral-500"
                        >
                            Price (INR)
                        </label>
                        <input 
                            type="text" 
                            name="price" 
                            id="price" 
                            value={formData.price}
                            onChange={handleChange} 
                            placeholder="0.00"
                            className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black placeholder-neutral-300 transition-colors duration-200"
                        />
                    </div>

                    {/* Stock Input Group */}
                    <div className="flex flex-col space-y-1.5">
                        <label 
                            htmlFor="stock" 
                            className="text-xs font-bold uppercase tracking-widest text-neutral-500"
                        >
                            Available Stock
                        </label>
                        <input 
                            type="number" 
                            name="stock" 
                            id="stock" 
                            value={formData.stock}
                            onChange={handleChange} 
                            placeholder="0"
                            min="0"
                            className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black placeholder-neutral-300 transition-colors duration-200"
                        />
                    </div>
                </div>

                {/* Category Selector Dropdown Interface */}
                <div className="flex flex-col space-y-1.5">
                    <label 
                        htmlFor="category" 
                        className="text-xs font-bold uppercase tracking-widest text-neutral-500"
                    >
                        Classification Category
                    </label>
                    <div className="relative">
                        <select 
                            name="category" 
                            id="category" 
                            value={formData.category}
                            onChange={handleChange} 
                            className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm rounded-none focus:outline-none focus:border-black appearance-none uppercase tracking-wider text-black cursor-pointer transition-colors duration-200"
                        >
                            {/* FIXED LINE HERE */}
                            <option key={Math.random()} value="disabled-placeholder" selected disabled className="text-neutral-300">
                                Select a category
                            </option>
                            {categories.map((cat) => (
                                <option key={cat._id} value={cat._id} className="text-black" >
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        {/* Minimalist Custom Chevron Indicator Arrow */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-black">
                            <svg className="fill-current h-4 w-4" xmlns="http://w3.org" viewBox="0 0 20 20">
                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                            </svg>
                        </div>
                    </div>
                </div>

                {message && <p className=" text-red-500">{message}</p>}

                {/* Primary Action Interactive Target */}
                <div className="pt-2">
                    <button 
                        type="submit"
                        className="w-full bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-widest py-4 transition-colors duration-200 rounded-none"
                    >
                        Publish Product
                    </button>
                </div>
            </form>
        </div>

    )
}