import { IoMdClose } from "react-icons/io";
import Cart from "../cart/Cart";
import { useNavigate } from "react-router-dom";

function CartSlide({ isOpen, handleToggleCart }) {
  const navigate = useNavigate();
  const handleCheckout = () => {
    // Handle checkout logic here
    navigate("/checkout");
  };

  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[30rem] h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* close button */}
      <div className="flex justify-end p-4">
        <button onClick={handleToggleCart}>
          <IoMdClose className="h-6 w-6 text-gray-600" />
        </button>
      </div>

      {/* cart items with scroller */}
      <div className="flex-grow p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4 ">Your Cart</h2>
        {/* Cart items */}
        <Cart />
      </div>

      {/* checkout button  */}
      <div className="p-4 bg-white sticky bottom-0">
        <button
          onClick={handleCheckout}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-semibold transition duration-300 "
        >
          Checkout
        </button>
        <p className="text-sm tracking-tighter text-gray-500 mt-2 text-center">
          Shipping charges, taxes and coupon code will calculate at checkout.
        </p>
      </div>
    </div>
  );
}

export default CartSlide;
