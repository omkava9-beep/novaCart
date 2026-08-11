import { GroupProductsByCategory } from "@/lib/actions/products";

import Image from "next/image";
import { ProductList } from "./products/page";
import { getPublishedProducts } from "@/lib/get-products";

export interface CategoryTypee {
  id: string;
  name: string;
  slug: string;
}

export interface ProducttType {
  _id: string;
  name: string;
  price: number;
  description: string;
  stock: number;
  category: CategoryTypee;
  images: string[];
  isActive: boolean;
}

export interface GroupProducts {
  [categoryName: string]: ProducttType[];
}

export default async function Home() {
  const products = await getPublishedProducts();
  const groupedData = GroupProductsByCategory(products);

  return (
    <div className="min-h-screen w-full bg-white text-black font-sans px-6 py-12 md:px-12 flex flex-col items-center">
      <main className="w-full max-w-4xl space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-black pb-8 gap-6">
          <div className="space-y-4">
            <Image
              className="object-contain"
              src="/next.svg"
              alt="Next.js logo"
              width={90}
              height={18}
              priority
            />
            <h1 className="text-3xl font-bold tracking-tighter uppercase max-w-md">
              To get started, edit the page.tsx file.
            </h1>
            <p className="text-xs font-medium tracking-tight text-neutral-500 max-w-sm leading-relaxed">
              Looking for a starting point or more instructions? Head over to{" "}
              <a
                href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                className="underline underline-offset-4 font-bold text-black hover:text-neutral-600 transition-colors"
              >
                Templates
              </a>{" "}
              or the{" "}
              <a
                href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                className="underline underline-offset-4 font-bold text-black hover:text-neutral-600 transition-colors"
              >
                Learning
              </a>{" "}
              center.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a
              className="flex h-12 items-center justify-center gap-2 bg-black text-white text-xs font-semibold uppercase tracking-widest px-6 rounded-none hover:bg-neutral-800 transition-colors duration-200"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
              Deploy Now
            </a>
            <a
              className="flex h-12 items-center justify-center border border-neutral-300 text-black text-xs font-semibold uppercase tracking-widest px-6 rounded-none hover:border-black transition-colors duration-200"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          </div>
        </div>

        <div className="space-y-16">
          {Object.entries(groupedData).map(([categoryName, productList]) => {
            return (
              <section key={categoryName} className="space-y-6">
                <div className="border-b border-neutral-200 pb-2">
                  <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">
                    {categoryName}
                  </h2>
                </div>
                <div className="w-full">
                  <ProductList data={productList} />
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
