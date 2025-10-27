import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'My Next.js App',
  description: 'A simple Next.js application with routing',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-gray-800 p-4">
          <div className="container mx-auto flex space-x-4">
            <Link href="/" className="text-white hover:text-gray-300 px-3 py-2">Home</Link>
            <Link href="/about" className="text-white hover:text-gray-300 px-3 py-2">About</Link>
            <Link href="/contacts" className="text-white hover:text-gray-300 px-3 py-2">Contact</Link>
            <Link href="/products" className="text-white hover:text-gray-300 px-3 py-2">Products</Link>
          </div>
        </nav>
        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
