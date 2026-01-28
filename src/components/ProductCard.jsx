import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    return (
        <div className="group relative bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            {/* Image Container */}
            <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-900">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Quick Add Button */}
                <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 w-12 h-12 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-full flex items-center justify-center shadow-lg translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-purple-600 hover:text-white dark:hover:bg-purple-600"
                    title="Add to Cart"
                >
                    <Plus className="w-6 h-6" />
                </button>
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="mb-2">
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                        {product.category}
                    </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
                    {product.title}
                </h3>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                        ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <div key={star} className="w-2 h-2 rounded-full bg-yellow-400" />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
