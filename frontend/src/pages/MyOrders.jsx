import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserOrders } from "../redux/slice/orderSlice.js";

function MyOrders() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchUserOrders());
  }, [dispatch]);

  const handleRowClick = (orderId) => {
    if (!orderId) return;
    navigate(`/order/${orderId}`);
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-500">Error: {error}</p>;

  const safeOrders = Array.isArray(orders)
    ? orders.filter((o) => o && typeof o === "object")
    : [];

  return (
    <div className="w-full max-w-7xl mx-auto p-2 sm:p-6 min-w-0">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">My Orders</h2>
      <div className="relative w-full shadow-md sm:rounded-lg overflow-x-auto bg-white">
        <table className="min-w-full text-left text-gray-500">
          <thead className="bg-gray-100 text-xs uppercase text-gray-700">
            <tr>
              <th className="py-2 px-4 sm:py-3">Image</th>
              <th className="py-2 px-4 sm:py-3">Order ID</th>
              <th className="py-2 px-4 sm:py-3">Created</th>
              <th className="py-2 px-4 sm:py-3">Shipping Address</th>
              <th className="py-2 px-4 sm:py-3">Items</th>
              <th className="py-2 px-4 sm:py-3">Price</th>
              <th className="py-2 px-4 sm:py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {safeOrders.length > 0 ? (
              safeOrders.map((order, idx) => {
                const firstItem = Array.isArray(order.orderItems)
                  ? order.orderItems[0]
                  : null;
                const itemsCount = Array.isArray(order.orderItems)
                  ? order.orderItems.length
                  : 0;

                return (
                  <tr
                    key={order._id || idx}
                    onClick={() => handleRowClick(order._id)}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      {firstItem?.image ? (
                        <img
                          src={firstItem.image}
                          alt={firstItem.name || "Order item"}
                          className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-lg"
                        />
                      ) : (
                        <span className="text-xs text-gray-400">No Image</span>
                      )}
                    </td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4 font-medium text-gray-900 whitespace-nowrap">
                      #{order._id || "N/A"}
                    </td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      {order.createdAt
                        ? `${new Date(order.createdAt).toLocaleDateString()} ${new Date(
                            order.createdAt,
                          ).toLocaleTimeString()}`
                        : "N/A"}
                    </td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      {order.shippingAddress
                        ? `${order.shippingAddress.city || "N/A"}, ${
                            order.shippingAddress.pincode || "N/A"
                          }`
                        : "N/A"}
                    </td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4">{itemsCount}</td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      ₹{Number(order.totalPrice || 0)}
                    </td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs sm:text-sm font-medium ${
                          order.isPaid
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {order.isPaid ? "Paid" : "Pending"}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="py-2 px-2 sm:py-4 sm:px-4 text-center text-gray-500"
                >
                  You have no orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MyOrders;
