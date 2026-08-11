
'use client';

import { useEffect, useState } from 'react';

export type OrderType = {
  user: {
    name: string;
    email: string;
    role: string;
  };
  status:
    | 'pending'
    | 'confirmed'
    | 'shipped'
    | 'delivered'
    | 'cancelled';
  totalAmount: number;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
};

export default function Orders() {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchData() {
    try {
      const resp = await fetch('http://localhost:3000/api/order');

      if (!resp.ok) {
        throw new Error('Error while fetching the orders');
      }

      const data: OrderType[] = await resp.json();
      setOrders(data);
    } catch (error) {
      console.error(error);
      setError('Unable to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount / 100);
  };

  const getStatusStyle = (status: OrderType['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';

      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200';

      case 'shipped':
        return 'bg-purple-100 text-purple-800 border-purple-200';

      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-200';

      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';

      default:
        return 'bg-neutral-100 text-neutral-800 border-neutral-200';
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-neutral-50 px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <div className="h-8 w-32 animate-pulse rounded bg-neutral-200" />
            <div className="mt-2 h-4 w-48 animate-pulse rounded bg-neutral-200" />
          </div>

          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-48 animate-pulse rounded-xl border border-neutral-200 bg-white"
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
        <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-5 text-center">
          <p className="font-medium text-red-700">{error}</p>

          <button
            onClick={fetchData}
            className="mt-4 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-black">
            Orders
          </h1>

          <p className="mt-1 text-sm text-neutral-500">
            Manage and monitor all customer orders
          </p>
        </div>

        {/* Empty state */}
        {orders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
            <h2 className="text-lg font-semibold text-neutral-800">
              No orders yet
            </h2>

            <p className="mt-1 text-sm text-neutral-500">
              Orders will appear here once customers place them.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order, index) => (
              <div
                key={`${order.user.email}-${index}`}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
              >
                {/* Order Header */}
                <div className="flex flex-col gap-4 border-b border-neutral-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                      Order #{index + 1}
                    </p>

                    <h2 className="mt-1 text-base font-bold text-neutral-900">
                      {order.user.name}
                    </h2>
                  </div>

                  <span
                    className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Order Content */}
                <div className="grid grid-cols-1 divide-y divide-neutral-200 md:grid-cols-3 md:divide-x md:divide-y-0">

                  {/* Customer */}
                  <div className="p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Customer
                    </p>

                    <p className="text-sm font-semibold text-neutral-900">
                      {order.user.name}
                    </p>

                    <p className="mt-1 break-all text-sm text-neutral-500">
                      {order.user.email}
                    </p>

                    <p className="mt-2 inline-block rounded bg-neutral-100 px-2 py-1 text-xs font-medium uppercase text-neutral-600">
                      {order.user.role}
                    </p>
                  </div>

                  {/* Shipping Address */}
                  <div className="p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Shipping Address
                    </p>

                    <p className="text-sm leading-6 text-neutral-700">
                      {order.shippingAddress.street}
                      <br />
                      {order.shippingAddress.city},{' '}
                      {order.shippingAddress.state}
                      <br />
                      {order.shippingAddress.pincode}
                    </p>
                  </div>

                  {/* Amount */}
                  <div className="p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Total Amount
                    </p>

                    <p className="text-2xl font-bold tracking-tight text-black">
                      {formatPrice(order.totalAmount)}
                    </p>

                    <p className="mt-2 text-xs text-neutral-500">
                      Order status: {order.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
