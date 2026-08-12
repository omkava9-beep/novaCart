import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/globals.css";
import Link from "next/link";
import { title } from "process";
import NavBar from "@/components/Navbar";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { CartContextProvider } from "@/context/CartContext";
import { Toaster } from "sonner";
import { url } from "inspector";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata : Metadata = {
  metadataBase : new URL('http://localhost:3000'),
  title : {
    default : 'My Website',
    template : '%s | my Website'
  },
  description : 'Welcome to my website , find the best products here',
  openGraph : {
    title: 'My website',
    description: 'Welcome to my website , find the best products here',
    url:'https://localhost:3000',
    siteName: 'My Website',
    images:[
      {
         url: "https://www.photopea.com/img/table.webp",
    width: 1200,
    height: 630
      }
    ],
    locale:'en_US',
    type:'website',
  }
}
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
       className="h-full"
    >
      <body className={`min-h-full flex flex-col ${geistSans.variable} ${geistMono.variable}  antialiased  bg-white`}>
        <CartContextProvider>
          <Suspense fallback={<div className="h-16 bg-gray-100 animate-pulse" />}>
            <NavBar />
          </Suspense>
          <Suspense fallback={<div className="h-16 bg-gray-100 animate-pulse" />}>
          {children}
          <Toaster position="top-right" richColors/>
          </Suspense>
          <footer className="flex items-center justify-center">
            The Footer
          </footer>
        </CartContextProvider>
      </body>
    </html>
  );
}
