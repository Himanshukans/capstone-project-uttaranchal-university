import { useDispatch } from "react-redux";
import { IoTrashBin } from "react-icons/io5";
import {
  removeFromCart,
  updateCartItemQuantity,
} from "../../redux/slice/cartSlice";

function Cart({ cart, userId, guestId }) {
  const dispatch = useDispatch();

  // add or subtract quantity of an item in the cart
  const handleAddToCart = (productId, delta, quantity, size, color) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1) {
      dispatch(
        updateCartItemQuantity({
          productId,
          quantity: newQuantity,
          guestId,
          userId,
          size,
          color,
        }),
      );
    }
  };

  const handleRemoveFromCart = (productId, size, color) => {
    dispatch(removeFromCart({ productId, guestId, userId, size, color }));
  };

  return (
    <div>
      {cart.products.map((product, index) => (
        <div
          key={index}
          className="flex items-start justify-between py-4 border-b"
        >
          <div className="flex items-start min-w-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-24 object-cover shrink-0 mr-3 sm:mr-4 rounded"
            />
            <div className="min-w-0">
              <h3 className="font-medium break-words">{product.name}</h3>
              <p className="text-sm text-gray-500">
                size: {product.size} | color: {product.color}
              </p>
              <div className="flex items-center mt-2">
                <button
                  onClick={() =>
                    handleAddToCart(
                      product.productId,
                      -1,
                      product.quantity,
                      product.size,
                      product.color,
                    )
                  }
                  className="border rounded px-2.5 py-1 text-lg font-medium hover:bg-gray-100 cursor-pointer"
                >
                  -
                </button>
                <span className="mx-3 font-medium">{product.quantity}</span>
                <button
                  onClick={() =>
                    handleAddToCart(
                      product.productId,
                      1,
                      product.quantity,
                      product.size,
                      product.color,
                    )
                  }
                  className="border rounded px-2.5 py-1 text-lg font-medium hover:bg-gray-100 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p>₹ {product.price.toLocaleString("en-IN")}</p>
            <button
              onClick={() =>
                handleRemoveFromCart(
                  product.productId,
                  product.size,
                  product.color,
                )
              }
              className="mt-2 cursor-pointer"
            >
              <IoTrashBin className="h-6 w-6 text-gray-500 hover:text-red-600" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;
