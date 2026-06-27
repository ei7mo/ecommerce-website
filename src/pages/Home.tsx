import { getProducts } from "../data/products";
import ProductCard from "../components/ProductCard";

function App() {
  const products = getProducts();

  return (
    <div className="flex-1 py-8">
      <div className="text-center py-16 px-8 max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to ShopHub</h1>
        <p className="text-xl text-gray-500 mb-8">Discover amazing products at great prices</p>
      </div>
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Products</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8 mt-8">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
