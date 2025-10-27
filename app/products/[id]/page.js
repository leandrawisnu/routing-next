"use client";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// This would typically come from an API or database
const products = [
  {
    id: 1,
    name: "4K Ultra HD Monitor",
    price: 349.99,
    description: "27-inch 4K UHD monitor with HDR and 99% sRGB color accuracy",
    image: "/monitor.jpg"
  },
  {
    id: 2,
    name: "Wireless Laser Printer",
    price: 199.99,
    description: "High-speed wireless laser printer with automatic duplex printing",
    image: "/printer.jpg"
  },
  {
    id: 3,
    name: "WiFi 6 Router",
    price: 179.99,
    description: "Next-gen WiFi 6 router with extended coverage and advanced security",
    image: "/router.jpg"
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    description: "RGB mechanical keyboard with customizable switches",
    image: "/keyboard.jpg"
  },
  {
    id: 5,
    name: "Wireless Mouse",
    price: 79.99,
    description: "Ergonomic wireless mouse with 12,000 DPI sensor",
    image: "/mouse.jpg"
  },
  {
    id: 6,
    name: "Noise-Canceling Headphones",
    price: 299.99,
    description: "Premium over-ear headphones with active noise cancellation",
    image: "/headphones.jpg"
  }
];

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [currentImage, setCurrentImage] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // In a real app, you would fetch the product data from an API
    const product = products.find(p => p.id === parseInt(id)) || null;
    setProduct(product);
    if (product) {
      setCurrentImage(product.image);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Product not found</h2>
          <Link 
            href="/products" 
            className="text-blue-600 hover:underline"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    // In a real app, you would add the product to the cart
    alert(`Added ${quantity} ${product.name}(s) to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <button 
        onClick={() => router.back()}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        Back to Products
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-4">
            <div className="relative h-96">
              <Image
                src={currentImage}
                alt={product.name}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <div className="flex items-center mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-500 ml-2">(24 reviews)</span>
          </div>

          <p className="text-3xl font-bold text-gray-900 mb-6">${product.price.toFixed(2)}</p>
          
          <p className="text-gray-700 mb-6">{product.longDescription || product.description}</p>
          
          <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Features</h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              {product.features?.map((feature, index) => (
                <li key={index}>{feature}</li>
              )) || <li>No features listed</li>}
            </ul>
          </div>

          <div className="border-t border-b border-gray-200 py-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Specifications</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(product.specs || {}).map(([key, value]) => (
                <div key={key} className="text-sm">
                  <span className="text-gray-500">{key}:</span>{' '}
                  <span className="text-gray-900 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4 mb-8">
            <div className="flex items-center border border-gray-300 rounded-md">
              <button 
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="px-3 py-2 text-gray-600 hover:bg-gray-100"
              >
                -
              </button>
              <span className="w-12 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(prev => prev + 1)}
                className="px-3 py-2 text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors"
            >
              Add to Cart
            </button>
          </div>

          <div className="text-sm text-gray-500">
            <p>Free shipping on orders over $50</p>
            <p>30-day return policy</p>
          </div>
        </div>
      </div>
    </div>
  );
}