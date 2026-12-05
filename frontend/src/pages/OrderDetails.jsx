import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrderDetails } from "../redux/slice/orderSlice.js";

function OrderDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { orderDetails, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (id) {
      dispatch(fetchOrderDetails(id));
    }
  }, [dispatch, id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">Error: {error}</p>;

  const safeItems = Array.isArray(orderDetails?.orderItems)
    ? orderDetails.orderItems.filter((item) => item && typeof item === "object")
    : [];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Order Details</h2>
      {!orderDetails ? (
        <p>No order details found.</p>
      ) : (
        <div className="p-4 sm:p-6 rounded-lg border">
          {/* order Information */}
          <div className="flex flex-col sm:flex-row justify-between mb-8">
            <div>
              <h3 className="text-lg md:text-xl font-semibold">
                Order ID: #{orderDetails._id || "N/A"}
              </h3>
              <p className="text-gray-600">
                {orderDetails.createdAt
                  ? new Date(orderDetails.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">
              <span
                className={`${
                  orderDetails.isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                } px-3 py-1 rounded-full text-sm font-medium mb-2`}
              >
                {orderDetails.isPaid ? "Paid" : "Not Paid Yet"}
              </span>
              <span
                className={`${
                  orderDetails.isDelivered
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                } px-3 py-1 rounded-full text-sm font-medium mb-2`}
              >
                {orderDetails.isDelivered ? "Delivered" : "Delivery Pending"}
              </span>
            </div>
          </div>

          {/* customer, payment & shipping information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-semibold mb-2">Payment Info</h4>
              <p>
                Payment Method:{" "}
                {orderDetails.paymentMethod ||
                  orderDetails.pamentMethod ||
                  "N/A"}
              </p>
              <p>Status: {orderDetails.isPaid ? "Paid" : "Not Paid Yet"}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2">Shipping Info</h4>
              <p>
                Shipping Method: {orderDetails.shippingMethod || "Standard"}
              </p>
              <p>
                Shipping Address:{" "}
                {orderDetails.shippingAddress
                  ? `${orderDetails.shippingAddress.city || "N/A"}, ${
                      orderDetails.shippingAddress.country || "N/A"
                    }`
                  : "N/A"}
              </p>
            </div>
          </div>

          {/* order items */}
          <div className="overflow-x-auto mb-6">
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <table className="min-w-full text-gray-600">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-4 text-left">Name</th>
                  <th className="py-2 px-4 text-left">Unit Price</th>
                  <th className="py-2 px-4 text-left">Quantity</th>
                  <th className="py-2 px-4 text-left">Total</th>
                </tr>
              </thead>
              <tbody>
                {safeItems.length > 0 ? (
                  safeItems.map((item, idx) => {
                    const price = Number(item.price || 0);
                    const qty = Number(item.quantity || 1);
                    return (
                      <tr
                        key={item.productId || item._id || idx}
                        className="border-b"
                      >
                        <td className="py-2 px-4 flex items-center">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name || "Product"}
                              className="w-12 h-12 object-cover rounded-lg mr-4"
                            />
                          ) : null}
                          {item.productId ? (
                            <Link
                              to={`/product/${item.productId}`}
                              className="text-blue-500 hover:underline"
                            >
                              {item.name || "Product"}
                            </Link>
                          ) : (
                            <span>{item.name || "Product"}</span>
                          )}
                        </td>
                        <td className="py-2 px-4">₹{price}</td>
                        <td className="py-2 px-4">{qty}</td>
                        <td className="py-2 px-4">₹{price * qty}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-4 px-4 text-center text-gray-500"
                    >
                      No items found in this order.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* back to orders */}
          <Link to="/my-orders" className="text-blue-500 hover:underline">
            Back To My Orders
          </Link>
        </div>
      )}
    </div>
  );
}

export default OrderDetails;
