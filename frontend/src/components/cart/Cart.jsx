import { IoTrashBin } from "react-icons/io5";

function Cart() {
  const cartItems = [
    {
      productId: 1,
      name: "Product 1",
      size: "M",
      color: "Red",
      quantity: 1,
      price: 50,
      image: "https://picsum.photos/200?random=1",
    },
    {
      productId: 2,
      name: "Product 2",
      size: "XL",
      color: "blue",
      quantity: 2,
      price: 500,
      image: "https://picsum.photos/200?random=2",
    },
  ];
  return (
    <div>
      {cartItems.map((item, index) => (
        <div
          key={index}
          className="flex items-start justify-between py-4 border-b"
        >
          <div className="flex items-start">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-24 ovject-cover mr-4 rounded"
            />
            <div>
              <h3>{item.name}</h3>
              <p className="text-sm text-gray-500">
                size: {item.size} | color: {item.color}
              </p>
              <div className="flex items-center mt-2">
                <button className="border rounded px-2 py-1 text-xl font-medium">
                  -
                </button>
                <span className="mx-4">{item.quantity}</span>
                <button className="border rounded px-2 py-1 text-xl font-medium">
                  +
                </button>
              </div>
            </div>
          </div>
          <div>
            <p>₹ {item.price.toLocaleString("en-IN")}</p>
            <button>
              <IoTrashBin className="h-6 w-6 mt-2 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;
