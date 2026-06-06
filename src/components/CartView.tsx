export const CartView = ({ cart, onCheckout, onBack }: { cart: any[], onCheckout: () => void, onBack: () => void }) => {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <button onClick={onBack} className="text-gray-500 hover:text-gray-800 mb-4">← Volver a productos</button>
      <h2 className="text-2xl font-bold mb-6">Tu Carrito</h2>
      
      {cart.length === 0 ? (
        <p className="text-gray-500">El carrito está vacío.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b pb-2">
              <span>{item.title}</span>
              <span className="font-bold">${item.price.toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between text-xl font-black pt-4 border-t">
            <span>Total:</span>
            <span>${total.toLocaleString()}</span>
          </div>
          <button 
            onClick={onCheckout}
            className="w-full mt-6 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700"
          >
            Finalizar Compra
          </button>
        </div>
      )}
    </div>
  );
};