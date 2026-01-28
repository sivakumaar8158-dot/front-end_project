import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../context/ProductContext";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
    const { products, loading } = useProducts();
    // Show only a few featured products
    const featuredProducts = products.slice(0, 4);

    return (
        <>
            <Hero />

            <section className="py-16 bg-white dark:bg-gray-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Featured Collection</h2>
                            <p className="text-gray-500 dark:text-gray-400">Handpicked essentials for your lifestyle.</p>
                        </div>
                        <Link to="/shop" className="hidden sm:flex items-center text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                            View All <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {loading ? (
                            <div className="col-span-full text-center py-10">Loading featured items...</div>
                        ) : (
                            featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        )}
                    </div>

                    <div className="mt-12 text-center sm:hidden">
                        <Link to="/shop" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700">
                            View All Products
                        </Link>
                    </div>
                </div>
            </section>

            {/* Newsletter / Promo Section */}
            <section className="py-20 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 md:p-16 text-center text-white overflow-hidden relative">
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Unlock 20% Off Your First Order</h2>
                            <p className="text-lg md:text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
                                Join our community and get exclusive access to new arrivals, special offers, and more.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
                                <input type="email" placeholder="Enter your email" className="px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white" />
                                <button className="px-8 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-black transition-colors">Subscribe</button>
                            </div>
                        </div>

                        {/* Decorative Circles */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                    </div>
                </div>
            </section>
        </>
    );
}
