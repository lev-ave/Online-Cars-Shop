import { useParams, Link } from "react-router"
import { products } from "../data/Products";
import Header from "../components/Header";
import { CartContext } from "../context/CartContext";
import { useContext } from "react";

function ProductDetails(){
    const {productId} = useParams()
    const { addToCart } = useContext(CartContext);
    
    const product = products.data.find(item => item.id === +productId)

     if (!product) {
    return (
      <div className="mx-auto max-w-4xl p-8 bg-[#3e0000] h-screen">
        <h1 className="text-2xl font-bold text-white"> Product Not Found </h1>
        <Link to="/" className="mt-4 inline-block text-white hover:underline">← Back to Home </Link>
      </div>
    );
  }
    
return (
  <section className="min-h-screen bg-[#3e0000]">
    <Header />
    <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white px-5">← Back to Products</Link>
    <div className="mx-auto max-w-7xl px-6">
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 lg:gap-12 gap-8 items-center rounded-3xl p-6 md:p-12 shadow-2xl border border-white/30">
        <img src={product.image} className="w-full max-w-lg h-50 md:h-80 rounded-2xl transition duration-500 hover:scale-105"/>
        <div className="flex flex-col justify-center text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-red-500 mb-4"> Featured Product </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight"> {product.name} </h1>
          <div className="w-20 h-1 bg-red-500 rounded-full mt-6 mb-8"></div>
          <p className="text-3xl md:text-4xl font-bold text-white"> ${product.price} </p>
          <button onClick={() => addToCart(product)} className="mt-10 w-full md:w-fit rounded-xl bg-white px-10 py-4 text-[#3e0000] font-bold text-lg shadow-lg transition-all duration-300 hover:bg-red-500 hover:text-white hover:scale-105 active:scale-95">
            Add to Cart →
          </button>
        </div>
      </div>
    </div>
  </section>
);

}

export default ProductDetails