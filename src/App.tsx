import { useState } from "react";
import ProductCard from "./components/Cards/ProductCard"
import Cart, { type CartItem } from "./components/Cart"
import Navbar from "./components/Navbar"
import { products } from "./staticData"


function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddToCart = (product: { id: number; name: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? {
              ...item,
              quantity: item.quantity + 1,
              totalPrice: (item.quantity + 1) * item.price,
            }
            : item
        );
      } else {
        return [
          ...prev,
          { ...product, quantity: 1, totalPrice: product.price },
        ];
      }
    });
  };
  return (
    <>
    <Navbar/>
     <div className="py-6 px-8">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map((prod) => (
          <ProductCard  
          key={prod.id}
           name={prod.name} 
           price={prod.price} 
           id={prod.id} 
           onAddToCart={handleAddToCart}/>
        ))}
        </div>

        <div className="flex justify-end py-6">
          <Cart items={cart}/>
        </div>
     </div>
    </>
  )
}

export default App
