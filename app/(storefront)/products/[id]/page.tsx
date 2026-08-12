import Image from "next/image";
import { getProductsData, type Product } from "../page";
import { Suspense } from "react";
import { ProducttType } from "../../page";
import { getPublishedProducts } from "@/lib/get-products";
import { Metadata } from "next";


export async function generateStaticParams() {

    const resp :ProducttType[] = await getPublishedProducts();

    console.log('it just run');
    return resp.map((item) => {
        return {
            id: item._id
        };
    });
}
export async function generateMetadata({params} : {params : Promise<{id : string}>}) : Promise<Metadata>{

    const id = (await params).id;
    const resp = await fetch(`http://localhost:3000/api/products/${id}`,{
        next: {
            tags:[`product-${id}`]
        }
    });
    const data:Product = await resp.json();
    
    return {
        title : data.name,
        description : data.description
    }
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const resp = await fetch(`http://localhost:3000/api/products/${id}`,{
        next: {
            tags:[`product-${id}`]
        }
    });
    const prod: Product = await resp.json();
    return (
            <div className="min-h-screen bg-white text-black px-6 py-12 md:px-12 max-w-7xl mx-auto">
                {/* Top Navigation / Breadcrumb */}
                <div className="mb-8 flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400">
                    <a href="/" className="hover:text-black transition-colors">Catalog</a>
                    <span>/</span>
                    <span className="text-neutral-500">
                        {typeof prod.category === 'object' ? prod.category?.name : prod.category}
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left Side: Dynamic Image Gallery */}
                    <div className="space-y-6">
                        {prod.images && prod.images.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {prod.images.map((img, index) => (
                                    <div 
                                        key={img + index} 
                                        className="relative aspect-square w-full overflow-hidden bg-neutral-50 border border-neutral-100 group"
                                    >
                                        <Image 
                                            src={img} 
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500" 
                                            alt={`${prod.name} view ${index + 1}`}
                                            priority={index === 0}
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="aspect-square bg-neutral-100 flex items-center justify-center border border-dashed border-neutral-300">
                                <p className="text-xs uppercase tracking-widest text-neutral-400">No images available</p>
                            </div>
                        )}
                    </div>

                    {/* Right Side: Product Details */}
                    <div className="flex flex-col justify-start lg:sticky lg:top-12 h-fit space-y-8">
                        {/* Header Info */}
                        <div className="border-b border-black pb-6">
                            <h1 className="text-3xl sm:text-4xl font-bold tracking-tighter uppercase mb-2">
                                {prod.name}
                            </h1>
                            <p className="text-2xl font-semibold tracking-tight">
                                ${prod.price?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </p>
                        </div>

                        {/* Stock & Availability Badges */}
                        <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-widest">
                            <span className={`inline-flex items-center px-2.5 py-1 border ${
                                prod.isActive 
                                    ? 'bg-neutral-900 border-transparent text-white' 
                                    : 'bg-white border-neutral-300 text-neutral-400 line-through'
                            }`}>
                                {prod.isActive ? 'In Stock' : 'Out Of Stock'}
                            </span>
                            
                            {prod.isActive && (
                                <span className="text-neutral-500">
                                    {prod.stock} Items Remaining
                                </span>
                            )}
                        </div>

                        {/* Description Paragraph */}
                        <div>
                            <h2 className="text-xs uppercase tracking-widest font-semibold mb-3 text-neutral-400">Description</h2>
                            <p className="text-neutral-600 leading-relaxed max-w-xl text-sm md:text-base">
                                {prod.description || "No description provided for this product collection item."}
                            </p>
                        </div>

                        {/* Action Interface Placeholder */}
                        {prod.isActive && (
                            <div className="pt-4">
                                <button className="w-full sm:w-auto bg-black text-white hover:bg-neutral-800 text-xs font-semibold uppercase tracking-widest px-8 py-4 transition-colors duration-200">
                                    Add To Bag
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
    );
}
