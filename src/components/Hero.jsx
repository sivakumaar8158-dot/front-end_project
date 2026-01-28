import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-24 pb-12 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute -top-[30%] -left-[10%] w-[700px] h-[700px] rounded-full bg-purple-400/30 blur-[100px] animate-pulse"></div>
                <div className="absolute top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-blue-400/30 blur-[100px] animate-pulse delay-1000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <div className="space-y-8 animate-fade-in-up">
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Luxury</span> <br />
                            Redefined.
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-lg">
                            Experience the finest collection of premium products curated just for you.
                            Elevate your lifestyle with our exclusive range.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-bold text-lg hover:shadow-lg hover:-translate-y-1 transition-all flex items-center">
                                Shop Now <ArrowRight className="ml-2 w-5 h-5" />
                            </button>
                            <button className="px-8 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-full font-bold text-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                                View Collections
                            </button>
                        </div>
                    </div>

                    {/* Hero Image / Visual */}
                    <div className="relative">
                        <div className="relative z-10 bg-gradient-to-tr from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 transform rotate-2 hover:rotate-0 transition-all duration-500 shadow-2xl border border-white/20">
                            <img
                                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop"
                                alt="Premium Product"
                                className="w-full h-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-500"
                            />

                            {/* Floating Badge */}
                            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
                                <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full">
                                    <span className="text-green-600 dark:text-green-400 font-bold text-xl">50%</span>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">Limited Offer</p>
                                    <p className="font-bold text-gray-900 dark:text-white">Summer Sale</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
