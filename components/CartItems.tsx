
'use client';

import { CartContext } from '@/context/CartContext';
import Image from 'next/image';
import { useContext } from 'react';

export function CartItems() {
  const ctx = useContext(CartContext);

  function incrementHandler(id: string) {
    ctx.incrementHandler(id);
  }

  return (
    <div className="w-full">
      {ctx.items.length === 0 ? (
        <p className="border border-dashed border-neutral-300 py-10 text-center text-xs uppercase tracking-widest text-neutral-500">
          Your cart is empty
        </p>
      ) : (
        <div className="flex max-h-[45vh] flex-col overflow-y-auto border-t border-black">
          {ctx.items.map((item) => {
            const formattedPrice = new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
            }).format((item.price * item.quantity) / 100);

            const imageSrc =
              item?.images?.[0] ||
              'https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U';

            return (
              <div
                key={item._id}
                className="flex flex-col gap-4 border-b border-black py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Product */}
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-black bg-neutral-50">
                    <Image
                      src={imageSrc}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold uppercase tracking-tight">
                      {item.name}
                    </h2>

                    <p className="mt-1 text-xs font-mono text-neutral-500">
                      In Stock: {item.stock}
                    </p>
                  </div>
                </div>

                {/* Quantity + Price */}
                <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
                  <div className="flex items-center border border-black">
                    <button
                      type="button"
                      className="border-r border-black px-3 py-1 text-sm transition-colors hover:bg-black hover:text-white"
                    >
                      −
                    </button>

                    <span className="min-w-10 px-3 py-1 text-center text-xs font-bold font-mono">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => incrementHandler(item._id)}
                      className="border-l border-black px-3 py-1 text-sm transition-colors hover:bg-black hover:text-white"
                    >
                      +
                    </button>
                  </div>

                  <span className="min-w-[90px] text-right text-sm font-bold tracking-tight">
                    {formattedPrice}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
