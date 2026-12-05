import { Link } from "react-router-dom";
import { FiTruck, FiClock, FiMapPin, FiPackage } from "react-icons/fi";

const shippingHighlights = [
  {
    icon: FiClock,
    title: "Order Processing",
    detail: "1–2 business days after order confirmation",
  },
  {
    icon: FiTruck,
    title: "Standard Delivery",
    detail: "3–7 business days across India",
  },
  {
    icon: FiPackage,
    title: "Shipping Charges",
    detail: "Free shipping on orders above ₹999 (₹79 below ₹999)",
  },
  {
    icon: FiMapPin,
    title: "Order Tracking",
    detail: "Real-time status updates in My Orders",
  },
];

function ShippingPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-200/80 px-3 py-1 rounded-full mb-3">
            <FiTruck className="w-3.5 h-3.5" />
            Store Policies
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Shipping Policy
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Everything you need to know about order processing times, delivery
            timelines, shipping charges, and order tracking.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {shippingHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-start gap-3.5"
              >
                <div className="p-2.5 rounded-lg bg-slate-100 text-slate-800 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Policy Sections */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              1. Order Processing Time
            </h2>
            <p>
              All orders are verified and packed within{" "}
              <span className="font-medium text-slate-800">
                1–2 business days
              </span>{" "}
              (excluding Sundays and public holidays). Orders placed after 6:00
              PM IST are processed on the next business day.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              2. Estimated Delivery Timelines
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-medium text-slate-800">
                  Metro Cities:
                </span>{" "}
                3–4 business days after dispatch.
              </li>
              <li>
                <span className="font-medium text-slate-800">
                  Rest of India:
                </span>{" "}
                5–7 business days after dispatch.
              </li>
              <li>
                Delivery timelines may vary slightly during festive sales,
                extreme weather, or regional courier disruptions.
              </li>
            </ul>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              3. Shipping Charges
            </h2>
            <p>
              We offer{" "}
              <span className="font-medium text-slate-800">
                complimentary standard shipping
              </span>{" "}
              on all prepaid orders above ₹999. For orders below ₹999, a flat
              shipping fee of ₹79 is applied at checkout.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              4. Tracking Your Order
            </h2>
            <p>
              You can monitor your order status (Processing, Shipped, Out for
              Delivery, or Delivered) anytime by visiting the{" "}
              <Link
                to="/my-orders"
                className="font-medium text-slate-900 underline hover:text-slate-700"
              >
                My Orders
              </Link>{" "}
              section in your account.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              5. Address Accuracy & Failed Delivery
            </h2>
            <p>
              Please verify your shipping address and phone number before
              completing checkout. If a package is returned due to an incorrect
              address or repeated failed delivery attempts, our support team
              will contact you to arrange re-dispatch.
            </p>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">
            Need help with a shipment?
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Share your Order ID with our team for quick shipping assistance.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ShippingPolicy;
