import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { CartView } from "./components/CartView";

// 1. Definimos la estructura (Interface)
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  sold: boolean;
}

const PRODUCTOS_INICIALES: Product[] = [
  { id: 1, title: "Lavadora samsung", price: 150000, image: "/images/Lavadora.jpg", sold: false },
  { id: 2, title: "Lavadora LG", price: 850000, image: "/images/Lavadora1.jpg", sold: false },
  { id: 3, title: "Nevera Samsung", price: 1200000, image: "/images/Nevera.jpg", sold: false },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showCart, setShowCart] = useState(false);

  // 2. Estado persistente para Productos (para que los "vendidos" no se olviden)
  const [productos, setProductos] = useState<Product[]>(() => {
    const saved = localStorage.getItem("misProductos");
    return saved ? JSON.parse(saved) : PRODUCTOS_INICIALES;
  });

  // 3. Estado persistente para el Carrito
  const [cart, setCart] = useState<Product[]>(() => {
    const saved = localStorage.getItem("miCarrito");
    return saved ? JSON.parse(saved) : [];
  });

  // 4. Guardar cambios en el navegador automáticamente
  useEffect(() => {
    localStorage.setItem("misProductos", JSON.stringify(productos));
  }, [productos]);

  useEffect(() => {
    localStorage.setItem("miCarrito", JSON.stringify(cart));
  }, [cart]);

  // Lógica para marcar como vendido y agregar al carrito
  const handleBuy = (id: number) => {
    // 1. Marcamos como vendido en la lista de productos
    setProductos(prev => prev.map(p => 
      p.id === id ? { ...p, sold: true } : p
    ));

    // 2. Buscamos el producto y lo agregamos al carrito
    const productToAdd = productos.find(p => p.id === id);
    if (productToAdd && !productToAdd.sold) {
      setCart(prev => [...prev, productToAdd]);
    }
  };

  const handleCheckout = () => {
    alert("¡Compra exitosa! Gracias por tu pedido.");
    setCart([]);
    setShowCart(false);
  };

  const filteredProducts = productos.filter((p) => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        onSearch={setSearchTerm} 
        cartCount={cart.length} 
        onShowCart={() => setShowCart(true)} 
      />
      
      <main className="p-8 max-w-6xl mx-auto">
        {showCart ? (
          <CartView 
            cart={cart} 
            onCheckout={handleCheckout} 
            onBack={() => setShowCart(false)} 
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((prod) => (
              <ProductCard 
                key={prod.id} 
                product={prod} 
                onAdd={() => handleBuy(prod.id)} 
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;