import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  deleteFromCart,
  updateQuantity,
} from "../../Redux/cartSlice";
import Footer from "../../Footer/Footer";

export default function Cart() {
  const { items, totalQuantity, totalAmount } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleDelete = (id) => {
    dispatch(deleteFromCart(id));
  };

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    } else {
      dispatch(deleteFromCart(id));
    }
  };

  // Calculate price values
  const originalTotal = items.reduce(
    (total, item) =>
      total +
      (item.originalPrice || item.finalPrice || item.price) * item.quantity,
    0
  );

  const finalTotal = items.reduce(
    (total, item) => total + (item.finalPrice || item.price) * item.quantity,
    0
  );

  const discount = originalTotal - finalTotal;
  const deliveryCharge = finalTotal > 499 ? 0 : 50;
  const amountToFreeDelivery = Math.max(0, 499 - finalTotal);

  return (
    <div className="p-4 md:p-6 bg-gray-900 min-h-screen text-gray-100">
      <h1 className="text-2xl font-bold mb-4">
        Your Cart ({totalQuantity} {totalQuantity === 1 ? "item" : "items"})
      </h1>

      {items.length === 0 ? (
        <div className="bg-gray-800 p-6 rounded-lg shadow text-center">
          <p className="text-gray-400 mb-4">Your cart is empty.</p>
          <button
            onClick={() => window.history.back()}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center bg-gray-800 p-4 rounded-lg shadow-md"
              >
                {/* Product Image */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 mb-4 sm:mb-0 sm:mr-4 flex-shrink-0">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-contain rounded"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 w-full">
                  <div className="flex justify-between">
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-400 hover:text-red-500 sm:hidden"
                    >
                      ×
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-gray-100 font-medium">
                      ₹{(item.finalPrice || item.price).toFixed(2)}
                    </p>
                    {item.originalPrice &&
                      item.originalPrice > (item.finalPrice || item.price) && (
                        <p className="text-gray-400 line-through text-sm">
                          ₹{item.originalPrice.toFixed(2)}
                        </p>
                      )}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                        className="bg-gray-700 px-3 py-1 rounded-l hover:bg-gray-600"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="px-4 bg-gray-700">{item.quantity}</span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                        className="bg-gray-700 px-3 py-1 rounded-r hover:bg-gray-600"
                      >
                        +
                      </button>
                    </div>

                    <div className="hidden sm:block">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-400 hover:text-red-500 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-gray-800 p-6 rounded-lg shadow-md sticky top-4">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>

              <div className="space-y-3">
                {/* Price Breakdown */}
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    Subtotal ({totalQuantity} items):
                  </span>
                  <span>₹{finalTotal.toFixed(2)}</span>
                </div>

                {/* Discount */}
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount:</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}

                {/* Delivery */}
                <div className="flex justify-between">
                  <span className="text-gray-400">Delivery:</span>
                  <span>
                    {deliveryCharge === 0 ? (
                      <span className="text-green-400">FREE</span>
                    ) : (
                      `₹${deliveryCharge.toFixed(2)}`
                    )}
                  </span>
                </div>

                {/* Total Amount */}
                <div className="border-t border-gray-700 pt-3 mt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>₹{(finalTotal + deliveryCharge).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Proceed to Checkout Button */}
              <button className="w-full bg-red-600 hover:bg-red-800 text-white py-3 rounded-lg font-medium mt-6 transition">
                Proceed to Checkout
              </button>

              {/* Free delivery message */}
              {amountToFreeDelivery > 0 && (
                <p className="text-sm text-green-400 mt-3 text-center">
                  Add ₹{amountToFreeDelivery.toFixed(2)} more for FREE delivery
                </p>
              )}

              {/* Payment Options */}
              <div className="mt-4 pt-4 border-t border-gray-700">
                <h3 className="text-sm font-medium text-gray-400 mb-2">
                  We accept:
                </h3>
                <div className="flex justify-center gap-4">
                  <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                    Visa
                  </span>
                  <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                    Mastercard
                  </span>
                  <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                    UPI
                  </span>
                  <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                    Net Banking
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
