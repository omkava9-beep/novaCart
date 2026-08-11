import ProductListSection from "@/components/ProductListSection";


export default function CartPage() {

    return (
        <div className="flex max-w-full justify-center bg-white">
        <div className=" flex flex-col max-w-1/2   px-4 py-8 bg-white text-black h-screen w-full">
            <h1 className="text-xl font-bold tracking-widest uppercase mb-8 border-b border-black pb-4">
                Shopping Cart
                <ProductListSection></ProductListSection>
            </h1>
        </div>
        </div>
    );
}