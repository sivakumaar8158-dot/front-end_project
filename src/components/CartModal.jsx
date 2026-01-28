import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";

export default function CartModal() {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Slide-over Content */}
            <div className="relative w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl h-full flex flex-col transform transition-transform duration-300 ease-in-out animation-slide-in-right">

                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-800">
                    <h2 className="text-xl font-bold flex items-center dark:text-white">
                        <ShoppingBag className="w-5 h-5 mr-2 text-purple-600" />
                        Your Cart
                    </h2>
                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-500 dark:text-gray-400"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-500 dark:text-gray-400">
                            <ShoppingBag className="w-16 h-16 opacity-20" />
                            <p className="text-lg font-medium">Your cart is empty</p>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-colors"
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-4 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl group"
                            >
                                <div className="w-20 h-20 rounded-lg overflow-hidden bg-white shrink-0">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h3 className="text-sm font-semibold truncate dark:text-white">{item.title}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">₹{item.price.toLocaleString("en-IN")}</p>

                                    <div className="flex items-center mt-2 space-x-3">
                                        <div className="flex items-center bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-l-lg"
                                            >
                                                <Minus className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                                            </button>
                                            <span className="w-8 text-center text-xs font-medium dark:text-white">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-r-lg"
                                            >
                                                <Plus className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-5 bg-gray-50 dark:bg-gray-800/80 border-t border-gray-200 dark:border-gray-800">
                        <div className="flex justify-between mb-4">
                            <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                            <span className="text-xl font-bold dark:text-white">₹{cartTotal.toLocaleString("en-IN")}</span>
                        </div>
                        <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl shadow-lg transform transition hover:scale-[1.02] active:scale-95">
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
