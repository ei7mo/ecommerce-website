import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import { useCart } from "../context/useCart";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(Number(id));
  const { addToCart, cartItems } = useCart();

  useEffect(() => {
    if (!product) {
      navigate("/");
    }
  }, [product, navigate]);

  if (!product) {
    return <h1 className="text-center text-2xl mt-16">Loading...</h1>;
  }

  const productInCart = cartItems.find((item) => item.id === product.id);
  const productQuantityLabel = productInCart ? `(${productInCart.quantity})` : "";

  return (
    <div className="flex-1 py-8">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow-md max-md:grid-cols-1">
          <div>
            <img src={product.image} alt={product.name} className="w-full h-auto rounded-lg" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
            <p className="text-4xl font-bold text-blue-500 mb-6">${product.price}</p>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">{product.description}</p>
            <button
              className="px-6 py-3 rounded bg-blue-500 text-white font-medium hover:bg-blue-700 transition-colors cursor-pointer"
              onClick={() => addToCart(product.id)}
            >
              Add to Cart {productQuantityLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
