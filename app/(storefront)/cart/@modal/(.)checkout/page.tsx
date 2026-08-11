'use client';

import { CartItems } from '@/components/CartItems';
import { CartContext } from '@/context/CartContext';
import { actionFun } from '@/lib/actions/order';
import { requireRole } from '@/lib/Auth';
import { useRouter } from 'next/navigation';
import { useActionState, useContext, useEffect, useRef } from 'react';
import { toast } from 'sonner';

export default function InterCeptingCheckout() {
  const ctx = useContext(CartContext);


  const router = useRouter();
   const hasRedirected = useRef(false);

  const actionwithdata = actionFun.bind(null, ctx.items);

  const [state, fun] = useActionState(actionwithdata, {
    street: '',
    city: '',
    state: '',
    pincode: '',
    error: '',
    success: false
  });



  useEffect(()=>{
    if((!ctx.items || ctx.items.length === 0 )  && !hasRedirected.current){
      hasRedirected.current = true
      router.replace('/cart');
      ctx.clearCart();
    }
  } , [ctx.items , router])
  useEffect(()=>{
    if(state.success ){
      toast.success('Order creation successfull');
      router.replace('/cart');
      ctx.clearCart();
    }
  } , [state.success , router])

  if(!ctx.items || ctx.items.length === 0 || hasRedirected.current){
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      

      <div
        className="absolute inset-0"
        onClick={() => router.back()}
      />


      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white text-black shadow-2xl">
        
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Checkout
            </h2>

            <p className="mt-1 text-xs text-neutral-500">
              Enter your shipping information
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.back()}
            className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-black"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-5">
          
          {/* Shipping Form */}
          <form action={fun} className="flex flex-col gap-5">
            
            <div>
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider">
                Shipping Address
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  name="street"
                  placeholder="Street"
                  required
                  className="rounded-lg border border-neutral-300 px-3 py-2.5 text-sm outline-none transition focus:border-black"
                />

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  required
                  className="rounded-lg border border-neutral-300 px-3 py-2.5 text-sm outline-none transition focus:border-black"
                />

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  required
                  className="rounded-lg border border-neutral-300 px-3 py-2.5 text-sm outline-none transition focus:border-black"
                />

                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode"
                  required
                  className="rounded-lg border border-neutral-300 px-3 py-2.5 text-sm outline-none transition focus:border-black"
                />
              </div>
            </div>

            {/* Cart */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Your Order
                </h3>

                <span className="text-xs text-neutral-500">
                  {ctx.items.length} item
                  {ctx.items.length !== 1 ? 's' : ''}
                </span>
              </div>

              <CartItems />
            </div>

            {/* Error */}
            {state.error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {state.error}
              </p>
            )}

            {state.success  && (
              <>
              <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
                Your order has been successfully placed.
              </p>
                <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">

                we will reach you out soon at your registered mobile number or email address
                </p>
              </>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-black px-4 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-neutral-800 active:scale-[0.99]"
            >
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
