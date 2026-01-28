export default function About() {
    return (
        <div className="pt-32 pb-20 min-h-screen bg-white dark:bg-gray-950">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">About LuxeMarket</h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
                    We are dedicated to bringing you the finest selection of premium products from around the globe.
                    Our mission is to make luxury accessible and shopping an experience to verify.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                        <h3 className="text-xl font-bold mb-4 dark:text-white">Quality First</h3>
                        <p className="text-gray-500 dark:text-gray-400">Every item is handpicked and quality checked.</p>
                    </div>
                    <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                        <h3 className="text-xl font-bold mb-4 dark:text-white">Global Shipping</h3>
                        <p className="text-gray-500 dark:text-gray-400">We deliver to over 100 countries worldwide.</p>
                    </div>
                    <div className="p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                        <h3 className="text-xl font-bold mb-4 dark:text-white">24/7 Support</h3>
                        <p className="text-gray-500 dark:text-gray-400">Our customer service team is always here to help.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
