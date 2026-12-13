import { useState, useEffect, useRef } from "react";
import ProductCard from "./ProductCard";
import { fetchProducts } from "../api/productsApi";

function ProductList({ onAddToCart }) {
    const [data, setData] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const sliderRef = useRef(null);

    useEffect(() => {
        async function loadProducts() {
            try {
                setIsLoading(true);
                setIsError(false);
                const productsData = await fetchProducts();
                setData(productsData);
            } catch {
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        }

        loadProducts();
    }, []);

    const scroll = (direction) => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({
                left: direction === "left" ? -320 : 320,
                behavior: "smooth",
            });
        }
    };

    if (isLoading) return <p>Loading ...</p>;
    if (isError) return <p>Error</p>;

    return (
        <section className="bg-[#3e0000] text-white py-10 scroll-animate">
            <div className="flex items-center justify-center flex-col">
                <h2 className="font-bold text-3xl">Our Cars</h2>
                <p className="text-base mt-2"> Choose the perfect car for you</p>
            </div>
            <div className="relative mt-7 px-12">
                <button onClick={() => scroll("left")} className="absolute left-1 top-1/2 -translate-y-1/2 z-10 text-white rounded-full w-10 h-10">
                    &#10094;
                </button>
                <div ref={sliderRef} className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide py-4">
                    {data?.data?.map(item => (
                        <ProductCard
                            product={item}
                            key={item.id}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>
                <button onClick={() => scroll("right")} className="absolute right-1 top-1/2 -translate-y-1/2 z-10 text-white rounded-full w-10 h-10">
                    &#10095;
                </button>
            </div>
        </section>
    );
}

export default ProductList;
