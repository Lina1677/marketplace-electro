// src/components/ProductCard.tsx

export const ProductCard = ({ product, onAdd }: { product: any, onAdd: () => void }) => {
  return (
    <div className={`bg-white border rounded-2xl p-5 flex flex-col group h-full ${product.sold ? 'opacity-75' : ''}`}>
      
      <div className="w-full aspect-square overflow-hidden rounded-xl mb-5 bg-gray-50 relative">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        {/* Etiqueta visual si está vendido */}
        {product.sold && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
            Vendido
          </div>
        )}
      </div>
      
      <div className="grow flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1">{product.title}</h3>
          <p className="text-blue-600 font-extrabold text-2xl tracking-tight">
            ${product.price.toLocaleString('es-CO')}
          </p>
        </div>
        
        <button 
          onClick={onAdd}
          disabled={product.sold} // <--- Bloquea el botón si está vendido
          className={`w-full mt-5 py-3.5 rounded-xl font-semibold transition-colors ${
            product.sold 
              ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
              : "bg-gray-900 text-white hover:bg-blue-600"
          }`}
        >
          {product.sold ? "Producto Agotado" : "Agregar al carrito"}
        </button>
      </div>
    </div>
  );
};