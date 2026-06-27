import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
};

function ProductCard({ product }: { product: Product }) {
  const { addToCart, cartItems } = useCart();
  const productInCart = cartItems.find((item) => item.id === product.id);
  const productQuantityLabel = productInCart ? `(${productInCart.quantity})` : "";

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
      <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-2xl font-bold text-blue-500 mb-4">${product.price}</p>
        <div className="flex gap-2">
          <Link
            to={`/products/${product.id}`}
            className="px-4 py-2 rounded bg-gray-500 text-white font-medium hover:bg-gray-600 transition-colors no-underline text-center"
          >
            View Details
          </Link>
          <button
            className="px-4 py-2 rounded bg-blue-500 text-white font-medium hover:bg-blue-700 transition-colors cursor-pointer"
            onClick={() => addToCart(product.id)}
          >
            Add to Cart {productQuantityLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
