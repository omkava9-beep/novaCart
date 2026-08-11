import { GroupProducts, ProducttType } from "@/app/(storefront)/page";

export function GroupProductsByCategory(products : ProducttType[]) : GroupProducts{
    return products.reduce<GroupProducts>((acc , val)=>{
        const catName = val.category.name;
        if(!acc[catName]){
            acc[catName] = [];
        }
        acc[catName].push(val);
        return acc;
    } , {})
}
