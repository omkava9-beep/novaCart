import { EditForm } from "@/components/edit-form";
import { getCategories } from "@/lib/get-products";
import Link from "next/link";


export default async function InterceptingForm() {
    const categories = await getCategories();
    const formDat = {
        name:'',
        description : '',
        price : '',
        stock : '',
        category : ''
    }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* backdrop */}
      <Link href={
        '/console'
      }>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"  />
      </Link>

      {/* modal */}
      <div className="relative z-10 bg-white p-10 rounded-xl">
         <EditForm categories={categories} id='' formDat={formDat}></EditForm>
      </div>
    </div>
  );
}