"use client";
import Link from "next/link";
export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold mb-6">Welcome to Our Website</h1>
      <p className="text-xl mb-8">Explore our amazing products and services</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-semibold mb-3">About Us</h2>
          <p className="mb-4">Learn more about our company and mission.</p>
          <Link href="/about" className="text-blue-600 hover:underline">Read More →</Link>
        </div>
        
        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-semibold mb-3">Our Products</h2>
          <p className="mb-4">Discover our wide range of products.</p>
          <Link href="/products" className="text-blue-600 hover:underline">View Products →</Link>
        </div>
        
        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-semibold mb-3">Contact Us</h2>
          <p className="mb-4">Get in touch with our team.</p>
          <Link href="/contact" className="text-blue-600 hover:underline">Contact Now →</Link>
        </div>
      </div>
    </div>
  );
}