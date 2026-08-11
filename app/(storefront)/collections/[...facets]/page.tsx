import { getPublishedProducts } from "@/lib/get-products";
import { notFound } from "next/navigation";

export default async function Facets({params} : {params : Promise<{facets : string[]}>}) {

    const {facets }=await params;

    let products = await getPublishedProducts();

    return (
        <div>{facets[0]}</div>
    );
}