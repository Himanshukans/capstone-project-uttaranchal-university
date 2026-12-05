import React from "react";

function RazorpayButton({ amount, shippingAddress, onSuccess, onError }) {
  const handlePayment = () => {
    if (!window.Razorpay) {
      alert("Razorpay SDK load error.");
      if (onError) onError(new Error("SDK not loaded"));
      return;
    }

    const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;

    const options = {
      key: keyId,
      amount: amount * 100, // convert inr into paisa
      currency: "INR",
      name: "College Project Store",
      description: "Test Order Payment",
      handler: function (response) {
        // Test flow: calling parent handler
        if (onSuccess) onSuccess(response);
      },
      prefill: {
        name:
          `${shippingAddress?.firstName || ""} ${shippingAddress?.lastName || ""}`.trim() ||
          "Test User",
        email: "user@example.com",
        contact: shippingAddress?.phone || "9999999999",
      },
      theme: {
        color: "#000000",
      },
      modal: {
        ondismiss: function () {
          if (onError) onError(new Error("Payment popup closed"));
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <button
      type="button"
      onClick={handlePayment}
      className="w-full bg-black text-white py-3 rounded hover:opacity-90"
    >
      Pay ₹{amount} with Razorpay
    </button>
  );
}

export default RazorpayButton;
