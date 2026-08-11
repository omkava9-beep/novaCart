import Image from "next/image";
import { Product } from "@/app/(storefront)/products/page"; // Adjust this import path to your project structure
import Link from "next/link";
import SubmitButton from "./SubmitButton";
import { ProducttType } from "@/app/(storefront)/page";

export default function ProductComponent({ product , edit}: { product: ProducttType , edit: boolean }) {

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(product.price / 100);
  let image ;
  if(!product || !product.images || !product.images[0]){
    image = "https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U"

  }else{
    image = product.images[0]
  }

  return (
    <div className="group flex flex-col justify-between bg-white text-black transition-all duration-300">
    
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-black bg-neutral-50">
        <Image
          src={image}
          alt={product.name}
          width={800}
          height={600}
          className="h-full w-full object-cover transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
          priority
        />
        {product.stock === 0 && (
          <span className="absolute top-2 left-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1">
            Sold Out
          </span>
        )}
      </div>
      <div className="pt-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2 mb-1">
          <h2 className="text-base font-bold tracking-tight uppercase leading-tight group-hover:underline">
            {product.name}
          </h2>
          <span className="text-base font-medium whitespace-nowrap tracking-tight">
            {formattedPrice}
          </span>
        </div>

        <p className="text-xs text-neutral-500 line-clamp-2 mb-4 flex-grow leading-relaxed">
          {product.description}
        </p>
        <div className="flex flex-col gap-2">
          <button 
            disabled={product.stock === 0}
            className="w-full border border-black bg-black text-white py-2 text-xs font-bold uppercase tracking-widest transition-colors duration-200 hover:bg-white hover:text-black disabled:bg-neutral-200 disabled:border-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed"
          >
            <Link href={`/products/${product._id}`}>
              {product.stock > 0 ? "View Product" : "Out of Stock"} 
            </Link>
          </button>


          <SubmitButton text="Add to Cart"
          data={{
            _id:product._id,
            name:product.name,
            price:product.price,
            stock : product.stock,
           images : product.images,
           quantity : 1
          }}
          className="w-full border border-black bg-black text-white py-2 text-xs font-bold uppercase tracking-widest transition-colors duration-200 hover:bg-white hover:text-black disabled:bg-neutral-200 disabled:border-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed">
          </SubmitButton>


          {
            edit &&

            <button 
              disabled={product.stock === 0}
              className="w-full border border-black bg-black text-white py-2 text-xs font-bold uppercase tracking-widest transition-colors duration-200 hover:bg-white hover:text-black disabled:bg-neutral-200 disabled:border-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed"

            >
              <Link href={`/console/products/edit/${product._id}`}>
                 Edit
              </Link>
            </button> 

          }

        </div>
      </div>
    </div>
  );
}
