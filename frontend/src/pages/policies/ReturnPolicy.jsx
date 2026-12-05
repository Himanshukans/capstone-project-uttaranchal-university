import { Link } from "react-router-dom";
import {
  FiRefreshCw,
  FiCheckSquare,
  FiCreditCard,
  FiAlertCircle,
} from "react-icons/fi";

const returnHighlights = [
  {
    icon: FiRefreshCw,
    title: "7-Day Return Window",
    detail: "Request a return or exchange within 7 days of delivery",
  },
  {
    icon: FiCheckSquare,
    title: "Condition Requirements",
    detail: "Unused, unwashed items with original tags & packaging",
  },
  {
    icon: FiRefreshCw,
    title: "Free Size & Color Exchange",
    detail: "Easy replacement subject to stock availability",
  },
  {
    icon: FiCreditCard,
    title: "Fast Refunds",
    detail: "Processed within 3–5 business days after quality check",
  },
];

function ReturnPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-200/80 px-3 py-1 rounded-full mb-3">
            <FiRefreshCw className="w-3.5 h-3.5" />
            Store Policies
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Returns &amp; Exchanges Policy
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            We want you to love every purchase. Here is everything you need to
            know about returning or exchanging an item.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {returnHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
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
              1. Eligibility for Returns &amp; Exchanges
            </h2>
            <p className="mb-2">
              You may request a return or exchange within{" "}
              <span className="font-medium text-slate-800">
                7 calendar days
              </span>{" "}
              from the date your order is marked as Delivered, provided the item
              meets the following conditions:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>The item is unworn, unwashed, and in original condition.</li>
              <li>
                All original brand tags, labels, and packaging are intact.
              </li>
              <li>
                Proof of purchase (Order ID from your account) is provided.
              </li>
            </ul>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              2. Size &amp; Color Exchanges
            </h2>
            <p>
              Need a different size or color? We offer a one-time exchange for
              the same product, subject to current stock availability. If your
              requested size or color is out of stock, you can opt for a full
              refund instead.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              3. Non-Returnable Items
            </h2>
            <p className="mb-2">
              For hygiene and safety reasons, certain items cannot be returned
              or exchanged unless received damaged or defective:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Innerwear, socks, and personal care accessories.</li>
              <li>Items marked as Final Sale or Clearance.</li>
              <li>Products damaged due to misuse or improper washing.</li>
            </ul>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              4. How to Initiate a Return or Exchange
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                Check your Order ID on the{" "}
                <Link
                  to="/my-orders"
                  className="font-medium text-slate-900 underline hover:text-slate-700"
                >
                  My Orders
                </Link>{" "}
                page.
              </li>
              <li>
                Submit a request via our{" "}
                <Link
                  to="/contact"
                  className="font-medium text-slate-900 underline hover:text-slate-700"
                >
                  Contact Us
                </Link>{" "}
                form mentioning your Order ID, item name, and reason for return
                or exchange.
              </li>
              <li>
                Our courier partner will arrange a doorstep pickup within 2–3
                business days.
              </li>
            </ol>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              5. Refund Timeline
            </h2>
            <p>
              Once the returned product reaches our facility and passes quality
              inspection, your refund is initiated within{" "}
              <span className="font-medium text-slate-800">
                3–5 business days
              </span>{" "}
              to your original payment method. Any non-refundable shipping fee
              paid on orders below ₹999 will be deducted unless the return is
              due to a damaged or wrong item delivered.
            </p>
          </section>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3 text-sm text-amber-900">
            <FiAlertCircle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
            <p>
              Received a damaged, defective, or incorrect item? Please contact
              us within 48 hours of delivery with photos so we can arrange an
              immediate free replacement.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">
            Want to request a return or exchange?
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Send us your Order ID and our support team will assist you right
            away.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
          >
            Request Return / Exchange
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ReturnPolicy;
