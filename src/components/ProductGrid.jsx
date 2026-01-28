import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductContext";
import { useSearchParams } from "react-router-dom";

export default function ProductGrid() {
    const { products, loading } = useProducts();
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("search")?.toLowerCase() || "";

    const categories = ["All", ...new Set(products.map((p) => p.category))];

    // Effect to reset category if searching
    useEffect(() => {
        if (searchQuery) {
            setActiveCategory("All");
        }
    }, [searchQuery]);

    const filteredProducts = products.filter((product) => {
        const matchesCategory = activeCategory === "All" || product.category === activeCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (loading) {
        return (
            <div className="min-h-[50vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-900" id="shop">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
                        Trending Now {searchQuery && <span className="text-purple-600">- Results for "{searchQuery}"</span>}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Explore our latest arrivals and best-selling products. Quality meets style in every item.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === category
                                ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg scale-105"
                                : "bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* Empty State */}
                {
                    filteredProducts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-xl text-gray-500">No products found in this category.</p>
                        </div>
                    )
                }
            </div >
        </section >
    );
}
