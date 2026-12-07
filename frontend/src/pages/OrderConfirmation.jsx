import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { cleanCart } from "../redux/slice/cartSlice.js";
import { Link } from "react-router-dom";

function OrderConfirmation() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { checkout } = useSelector((state) => state.checkout);

  // clear cart after order confirmation
  useEffect(() => {
    if (checkout && checkout._id) {
      dispatch(cleanCart());
      localStorage.removeItem("cart");
    } else {
      navigate("/my-orders");
    }
  }, [checkout, dispatch, navigate]);

  const calculateEstimatedDelivery = (createdAt) => {
    const orderDate = new Date(createdAt);
    orderDate.setDate(orderDate.getDate() + 7); // Add 7 days for estimated delivery
    return orderDate.toLocaleDateString();
  };
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-white overflow-x-hidden">
      <h1 className="text-2xl sm:text-4xl font-bold text-center text-emerald-700 mb-6 sm:mb-8">
        Thank you for your order!
      </h1>

      {checkout && (
        <div className="p-4 sm:p-6 rounded-lg border min-w-0">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mb-8 sm:mb-12">
            {/* order Id and Date */}
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-semibold break-all">
                Order ID: {checkout._id}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Order Date: {new Date(checkout.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* estimated delivery date */}
            <div className="shrink-0 sm:text-right">
              <p className="text-emerald-700 text-sm font-medium">
                Estimated Delivery:{" "}
                {calculateEstimatedDelivery(checkout.createdAt)}
              </p>
            </div>
          </div>

          {/* order items */}
          <div className="mb-8 sm:mb-12 space-y-4">
            {checkout.checkoutItems.map((item) => (
              <div
                key={item.productId}
                className="flex items-center gap-3 sm:gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm sm:text-md font-semibold break-words">
                    {item.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {item.color}, {item.size}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm sm:text-md font-medium">
                    ₹{item.price}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Qty: {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* payment and shipping details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {/* payment details */}
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-2">
                Payment
              </h4>
              <p className="text-gray-600 text-sm sm:text-base">Razorpay</p>
            </div>

            {/* delivery details  */}
            <div className="min-w-0">
              <h4 className="text-base sm:text-lg font-semibold mb-2">
                Delivery
              </h4>
              <p className="text-gray-600 text-sm sm:text-base break-words">
                {checkout.shippingAddress.address}
              </p>
              <p className="text-gray-600 text-sm sm:text-base break-words">
                {checkout.shippingAddress.city} {checkout.shippingAddress.state}{" "}
                {checkout.shippingAddress.pincode}{" "}
                {checkout.shippingAddress.country}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              to="/my-orders"
              className="w-full sm:w-auto text-center bg-black text-white px-6 py-2.5 rounded-lg hover:bg-gray-800 transition font-medium"
            >
              Back to My Orders
            </Link>
            <Link
              to="/collections/all"
              className="text-sm text-emerald-700 hover:underline font-medium"
            >
              Continue Shopping →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderConfirmation;
