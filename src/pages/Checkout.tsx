import { useCart } from "../context/useCart";

function Checkout() {
  const {
    getCartItemsWithProducts,
    updateQuantity,
    removeFromCart,
    getCartTotal,
    clearCart,
  } = useCart();

  const cartItems = getCartItemsWithProducts();
  const total = getCartTotal();

  function placeOrder() {
    alert("Success Order!");
    clearCart();
  }

  return (
    <div className="flex-1 py-8">
      <div className="max-w-6xl mx-auto px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Checkout</h1>
        <div className="grid grid-cols-[2fr_1fr] gap-8 mt-8 max-md:grid-cols-1">
          {/* Order items */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Order Summary
            </h2>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 py-6 border-b border-gray-200 last:border-b-0 max-md:flex-col"
              >
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-800 mb-1">
                    {item.product?.name}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    ${item.product?.price} each
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 max-md:items-start">
                  <div className="flex items-center gap-2">
                    <button
                      className="w-8 h-8 border border-gray-300 bg-white rounded cursor-pointer text-xl flex items-center justify-center hover:bg-gray-100 transition-colors"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="min-w-[40px] text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      className="w-8 h-8 border border-gray-300 bg-white rounded cursor-pointer text-xl flex items-center justify-center hover:bg-gray-100 transition-colors"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="font-bold text-gray-800 text-lg">
                    ${((item.product?.price ?? 0) * item.quantity).toFixed(2)}
                  </p>
                  <button
                    className="px-4 py-2 text-sm rounded bg-gray-500 text-white font-medium hover:bg-gray-600 transition-colors cursor-pointer"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white p-8 rounded-lg shadow-md h-fit sticky top-28 max-md:static">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Total</h2>
            <div className="flex justify-between mb-4 pb-4 border-b border-gray-200">
              <p className="text-lg text-gray-500">Subtotal:</p>
              <p className="text-lg font-bold text-gray-800">
                ${total.toFixed(2)}
              </p>
            </div>
            <div className="flex justify-between mb-6 pb-6 border-b-2 border-gray-800">
              <p className="text-lg text-gray-500">Total:</p>
              <p className="text-2xl font-bold text-blue-500">
                ${total.toFixed(2)}
              </p>
            </div>
            <button
              className="w-full px-8 py-4 rounded bg-blue-500 text-white font-medium text-lg hover:bg-blue-700 transition-colors cursor-pointer"
              onClick={placeOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
