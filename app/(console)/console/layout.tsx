import { headers } from "next/headers";
import Link from "next/link";
import React from "react";

export default async function Layout({ children , orders , stocks }: { children: React.ReactNode , orders : React.ReactNode , stocks : React.ReactNode}) {
  const role = (await headers()).get('x-user-role')
  console.log(role)


  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sticky Header with a blurred background blur effect */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo / Brand Name */}
          <div className="flex items-center gap-8">
            <Link href="/console" className="text-xl font-bold tracking-tight text-blue-600">
              Console
            </Link>

            {
              role === 'admin' &&
              <nav className="flex items-center gap-6">
              <Link 
                href="/console/products" 
                className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
              >
                My Products
              </Link>
            </nav>
            }
          </div>


          {/* Optional Right Side Layout Placeholder (e.g., Profile / Theme) */}
          <div className="flex items-center gap-4">
            <span className="h-8 w-8 rounded-full bg-gray-200" />
          </div>
        </div>
      </header>
  
      {/* Main Responsive Content Shell */}
      <main className="max-w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          {children}
          {orders} 
          {
            stocks
          }
        </section>
      </main>
    </div>
  );
}
