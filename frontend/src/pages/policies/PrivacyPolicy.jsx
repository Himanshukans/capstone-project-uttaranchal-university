import { Link } from "react-router-dom";
import { FiShield, FiLock, FiDatabase, FiUserCheck } from "react-icons/fi";

const privacyHighlights = [
  {
    icon: FiDatabase,
    title: "Data We Collect",
    detail: "Name, email, shipping address, and order history only",
  },
  {
    icon: FiLock,
    title: "Secure Payments",
    detail: "Encrypted checkout; we never store card or UPI PIN details",
  },
  {
    icon: FiUserCheck,
    title: "No Data Selling",
    detail: "Your personal information is never sold to third parties",
  },
  {
    icon: FiShield,
    title: "Account Control",
    detail: "Update your profile or request data removal anytime",
  },
];

function PrivacyPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-200/80 px-3 py-1 rounded-full mb-3">
            <FiShield className="w-3.5 h-3.5" />
            Store Policies
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Your privacy matters to us. This policy explains what information we
            collect, how we use it to fulfill your orders, and how we keep it
            protected.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {privacyHighlights.map((item, idx) => {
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
              1. Information We Collect
            </h2>
            <p className="mb-2">
              When you register an account, browse products, place an order, or
              contact our support team, we may collect the following details:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-medium text-slate-800">
                  Account Details:
                </span>{" "}
                Full name, email address, and encrypted password.
              </li>
              <li>
                <span className="font-medium text-slate-800">
                  Order &amp; Delivery Information:
                </span>{" "}
                Shipping address, city, postal code, phone number, and items
                purchased.
              </li>
              <li>
                <span className="font-medium text-slate-800">
                  Support Queries:
                </span>{" "}
                Messages and subject details submitted through our Contact Us
                form.
              </li>
            </ul>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Process, pack, ship, and deliver your orders accurately.</li>
              <li>
                Provide order tracking updates in your{" "}
                <Link
                  to="/my-orders"
                  className="font-medium text-slate-900 underline hover:text-slate-700"
                >
                  My Orders
                </Link>{" "}
                dashboard.
              </li>
              <li>
                Respond to customer support, return, and exchange requests.
              </li>
              <li>
                Maintain account security and prevent unauthorized access or
                fraudulent activity.
              </li>
            </ul>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              3. Payment Security
            </h2>
            <p>
              All online transactions are processed through secure payment
              gateways. We{" "}
              <span className="font-medium text-slate-800">
                do not store your credit/debit card numbers, CVV, or UPI PIN
              </span>{" "}
              on our servers. Passwords are stored in hashed format, and
              authenticated sessions are protected using secure tokens.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              4. Sharing of Information
            </h2>
            <p>
              We do not sell, rent, or trade your personal data. Information is
              shared strictly on a need-to-know basis with delivery partners (to
              ship your order) and payment processors (to verify transactions),
              or when required by applicable law.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              5. Local Storage &amp; Session Tokens
            </h2>
            <p>
              We use browser local storage to keep you signed in and preserve
              your shopping cart items across page reloads. You can clear this
              data anytime by logging out or clearing your browser storage.
            </p>
          </section>

          <section className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              6. Your Rights &amp; Contact
            </h2>
            <p>
              You may review your profile details anytime or contact us to
              request updates or deletion of your account information. For any
              privacy-related questions, reach out via our{" "}
              <Link
                to="/contact"
                className="font-medium text-slate-900 underline hover:text-slate-700"
              >
                Contact Us
              </Link>{" "}
              page.
            </p>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">
            Questions about your data or privacy?
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Our team is happy to clarify how your account and order data are
            handled.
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

export default PrivacyPolicy;
