import { products } from '@/lib/products';
import ProductCard from './components/ProductCard';

export default function Home() {
  const categories = [...new Set(products.map(p => p.category))];
  
  return (
    <div>
      {/* Hero Section */}
      <div className="relative overflow-hidden py-20 mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl font-bold mb-6">
              <span className="gradient-text">Welcome to NeoShop</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover premium products with cutting-edge technology. Shop the future today.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="glass-effect px-6 py-3 rounded-full">
                <span className="text-purple-400 font-semibold">🚀 Free Shipping</span>
              </div>
              <div className="glass-effect px-6 py-3 rounded-full">
                <span className="text-cyan-400 font-semibold">✨ Premium Quality</span>
              </div>
              <div className="glass-effect px-6 py-3 rounded-full">
                <span className="text-amber-400 font-semibold">🔒 Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="container mx-auto px-4 mb-12">
        <div className="flex gap-3 justify-center flex-wrap">
          <button className="glass-effect px-6 py-2.5 rounded-full text-white font-semibold hover:bg-gradient-to-r hover:from-purple-600 hover:to-cyan-600 transition">
            All Products
          </button>
          {categories.map((category) => (
            <button 
              key={category}
              className="glass-effect px-6 py-2.5 rounded-full text-gray-300 font-semibold hover:bg-gradient-to-r hover:from-purple-600 hover:to-cyan-600 hover:text-white transition"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 pb-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Featured Products</h2>
            <p className="text-gray-400">Explore our curated collection of premium items</p>
          </div>
          <div className="glass-effect px-4 py-2 rounded-lg">
            <span className="text-gray-300">{products.length} Products</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-effect p-8 rounded-2xl text-center group hover:border-purple-500/50 transition">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Fast Delivery</h3>
            <p className="text-gray-400">Free shipping on all orders over $50</p>
          </div>
          
          <div className="glass-effect p-8 rounded-2xl text-center group hover:border-purple-500/50 transition">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Secure Payment</h3>
            <p className="text-gray-400">100% secure SSL encrypted checkout</p>
          </div>
          
          <div className="glass-effect p-8 rounded-2xl text-center group hover:border-purple-500/50 transition">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Easy Returns</h3>
            <p className="text-gray-400">30-day money back guarantee</p>
          </div>
        </div>
      </div>
    </div>
  );
}
