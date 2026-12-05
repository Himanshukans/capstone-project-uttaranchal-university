import { useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronDown, FiHelpCircle } from "react-icons/fi";

const faqData = [
  {
    id: 1,
    category: "Orders & Shipping",
    question: "How can I track my order after placing it?",
    answer:
      "Once your order is placed, you can view its current status and order history anytime from the My Orders page in your account profile.",
  },
  {
    id: 2,
    category: "Orders & Shipping",
    question: "How long does delivery usually take?",
    answer:
      "Standard orders are typically processed within 1–2 business days and delivered within 3–7 business days depending on your location.",
  },
  {
    id: 3,
    category: "Returns & Refunds",
    question: "What is your return and exchange policy?",
    answer:
      "Eligible items can be returned or exchanged within 7 days of delivery provided they are unused, unwashed, and in their original packaging with tags intact.",
  },
  {
    id: 4,
    category: "Returns & Refunds",
    question: "How long does it take to receive a refund?",
    answer:
      "Once a returned item passes inspection, refunds are initiated within 3–5 business days back to your original payment method.",
  },
  {
    id: 5,
    category: "Payments & Account",
    question: "What payment methods are supported?",
    answer:
      "We support online payments via Razorpay (UPI, cards, net banking) as well as standard checkout options available during order placement.",
  },
  {
    id: 6,
    category: "Payments & Account",
    question: "How do I choose size, color, and check stock availability?",
    answer:
      "On each product detail page, you can select your preferred size and color before adding the item to your cart. Stock availability is updated as orders are fulfilled.",
  },
];

const categories = [
  "All",
  "Orders & Shipping",
  "Returns & Refunds",
  "Payments & Account",
];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState(1);

  const filteredFaqs =
    activeCategory === "All"
      ? faqData
      : faqData.filter((item) => item.category === activeCategory);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-200/80 px-3 py-1 rounded-full mb-3">
            <FiHelpCircle className="w-3.5 h-3.5" />
            Help Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Quick answers to common questions about orders, shipping, returns,
            and payments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/80 transition-colors"
                >
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                      {item.category}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.question}
                    </span>
                  </div>
                  <FiChevronDown
                    className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">
            Still have questions?
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Our support team is ready to help with any order or store query.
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

export default FAQ;
