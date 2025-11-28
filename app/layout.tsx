import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { getCartData } from './actions/cartActions';

export const metadata: Metadata = {
  title: 'NeoShop - Modern E-Commerce',
  description: 'A modern dark-themed shopping experience built with Next.js and Server Actions',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cartData = await getCartData();
  const itemCount = cartData.success 
    ? cartData.data!.items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <html lang="en">
      <body>
        <nav className="glass-effect sticky top-0 z-50 border-b border-gray-700">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition">
                  <span className="text-2xl">🛍️</span>
                </div>
                <span className="text-2xl font-bold gradient-text">NeoShop</span>
              </Link>
              
              <div className="flex gap-8 items-center">
                <Link 
                  href="/" 
                  className="text-gray-300 hover:text-purple-400 transition font-medium flex items-center gap-2"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    strokeWidth={2} 
                    stroke="currentColor" 
                    className="w-5 h-5"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" 
                    />
                  </svg>
                  Products
                </Link>
                
                <Link 
                  href="/cart" 
                  className="relative bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-6 py-2.5 rounded-full font-semibold hover:from-purple-700 hover:to-cyan-700 transition shadow-lg hover:shadow-purple-500/50 flex items-center gap-2"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    strokeWidth={2} 
                    stroke="currentColor" 
                    className="w-5 h-5"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" 
                    />
                  </svg>
                  Cart
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-500 text-slate-900 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-pulse">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        <main className="min-h-screen">
          {children}
        </main>
        
        <footer className="glass-effect border-t border-gray-700 py-12 mt-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🛍️</span>
                  </div>
                  <span className="text-xl font-bold gradient-text">NeoShop</span>
                </div>
                <p className="text-gray-400 text-sm">Modern e-commerce experience with cutting-edge technology.</p>
              </div>
              
              <div>
                <h3 className="text-white font-semibold mb-3">Shop</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link href="/" className="hover:text-purple-400 transition">All Products</Link></li>
                  <li><Link href="/" className="hover:text-purple-400 transition">Electronics</Link></li>
                  <li><Link href="/" className="hover:text-purple-400 transition">Accessories</Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-white font-semibold mb-3">Support</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-purple-400 transition">Help Center</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition">Shipping Info</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition">Returns</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-white font-semibold mb-3">Company</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-purple-400 transition">About Us</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition">Contact</a></li>
                  <li><a href="#" className="hover:text-purple-400 transition">Privacy Policy</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-700 pt-8 text-center">
              <p className="text-gray-400 text-sm">&copy; 2025 NeoShop. Built with Next.js 15 and Server Actions.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
