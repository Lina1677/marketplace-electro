export const Navbar = ({ onSearch, cartCount, onShowCart }: { onSearch: (term: string) => void, cartCount: number, onShowCart: () => void }) => {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-black text-blue-600 cursor-pointer" onClick={() => window.location.reload()}>Marketplace</h1>
        
        <div className="flex items-center gap-6">
          <input 
            type="text" 
            placeholder="Buscar..." 
            onChange={(e) => onSearch(e.target.value)}
            className="border p-2 rounded-full px-4 w-48"
          />
          <button onClick={onShowCart} className="relative font-bold">
            🛒 Carrito ({cartCount})
          </button>
        </div>
      </div>
    </nav>
  );
};