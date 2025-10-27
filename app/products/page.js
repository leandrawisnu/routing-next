import Link from "next/link";
import Image from "next/image";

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

export default function Products() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Our Products</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-48 bg-gray-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                <Link 
                  href={`/products/${product.id}`}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}