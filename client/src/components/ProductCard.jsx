import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const { cart, setCart } = useAppContext();
  const [qty, setQty] = useState(1);

  const addToCart = () => {
    const quantity = Math.max(1, Number(qty) || 1);
    const exists = cart.find((p) => p.id === product.id);
    if (exists) {
      setCart(
        cart.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + quantity } : p
        )
      );
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="relative overflow-hidden rounded-lg">
        <img src={product.thumbnail} alt={product.title} className="h-48 w-full object-cover transition group-hover:scale-105" />
      </div>
      <div className="mt-3">
        <h3 className="font-semibold text-slate-900 line-clamp-1">{product.title}</h3>
        <p className="mt-1 text-slate-700">$ {product.price}</p>
        <div className="mt-3 flex items-center gap-3">
          <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} className="w-16 rounded-md border border-slate-300 p-2 text-slate-900" />
          <button onClick={addToCart} className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-700">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
