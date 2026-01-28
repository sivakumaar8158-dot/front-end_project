import { createContext, useContext, useState, useEffect } from "react";
import { products as localProducts } from "../data/products";

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                // Fetch 100 products from DummyJSON
                const response = await fetch('https://dummyjson.com/products?limit=100');
                const data = await response.json();

                // Process API data
                const apiProducts = data.products.map(p => ({
                    id: `api-${p.id}`, // Avoid ID collisions
                    title: p.title,
                    price: Math.round(p.price * 83), // Convert USD to approximate INR
                    category: mapCategory(p.category),
                    image: p.thumbnail,
                    description: p.description,
                    rating: p.rating
                }));

                // Merge with local data (local products first as "Featured" or specific items)
                setProducts([...localProducts, ...apiProducts]);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError("Failed to load products. Showing offline functionality.");
                // Fallback to local products only
                setProducts(localProducts);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Helper to map API categories to our simplified categories
    const mapCategory = (apiCategory) => {
        const cat = apiCategory.toLowerCase();
        if (cat.includes('phone') || cat.includes('laptop') || cat.includes('watch') || cat.includes('automotive')) return 'Electronics';
        if (cat.includes('shirt') || cat.includes('dress') || cat.includes('shoes') || cat.includes('jewel')) return 'Clothing';
        if (cat.includes('furniture') || cat.includes('lighting') || cat.includes('home')) return 'Home Essentials';
        if (cat.includes('grocer')) return 'Groceries';
        if (cat.includes('beauty') || cat.includes('skin') || cat.includes('fragrance')) return 'Makeover';
        if (cat.includes('top')) return 'Clothing'; // Generic
        return 'Other';
    };

    return (
        <ProductContext.Provider value={{ products, loading, error }}>
            {children}
        </ProductContext.Provider>
    );
};
