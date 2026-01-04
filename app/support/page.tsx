// app/support/page.tsx
import {
  Search,
  HelpCircle,
  MessageCircle,
  Mail,
  Phone,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

export default function SupportPage() {
  const categories = [
    { title: "Account & Profile", desc: "Manage your account settings and profile" },
    { title: "Billing & Payments", desc: "Subscriptions, invoices, and payment methods" },
    { title: "Security & Privacy", desc: "Passwords, 2FA, and data protection" },
    { title: "Features & Usage", desc: "How to use the product and its features" },
    { title: "Troubleshooting", desc: "Fix common issues and errors" },
    { title: "API & Developers", desc: "Documentation and integration guides" },
  ];

  const faqs = [
    {
      q: "How do I reset my password?",
      a: "Click “Forgot password?” on the login page, enter your email, and we’ll send you a secure reset link instantly.",
    },
    {
      q: "Can I change my subscription plan?",
      a: "Yes! Go to Billing → Manage Subscription and choose any plan. Changes take effect immediately.",
    },
    {
      q: "Is my data safe with you?",
      a: "Absolutely. We use bank-level 256-bit SSL encryption and never store payment details.",
    },
    {
      q: "Do you offer refunds?",
      a: "Yes — 30-day money-back guarantee on all plans, no questions asked.",
    },
    {
      q: "How fast is your support?",
      a: "Live chat: under 2 minutes. Email: under 1 hour. We’re here 24/7.",
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-5xl mx-auto px-6 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              How can we help you today?
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Search our knowledge base or get in touch with our team
            </p>

            {/* Search Bar */}
            
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Browse by topic
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((cat) => (
                <div
                  key={cat.title}
                  className="group bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 border border-gray-200 dark:border-gray-800 cursor-pointer"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition">
                    <HelpCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {cat.desc}
                  </p>
                  <span className="text-blue-600 dark:text-blue-400 font-medium flex items-center group-hover:gap-3 transition-all">
                    Learn more
                    <ChevronRight className="w-5 h-5" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4 text-black">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden border"
                >
                  <summary className="flex items-center justify-between px-8 py-6 cursor-pointer list-none font-semibold text-lg text-gray-900 dark:text-white hover:bg-black dark:hover:text-white transition">
                    <span>{faq.q}</span>
                    <ChevronRight className="w-6 h-6 text-gray-500 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="px-8 pb-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              Still need help?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
              Our team is here for you 24/7
            </p>

            <div className="grid md:grid-cols-3 gap-10 max-w-4xl mx-auto">
              {/* Live Chat */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-10 shadow-xl hover:shadow-2xl transition">
                <MessageCircle className="w-14 h-14 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-3">Live Chat</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Average response time: <strong>{"< 90 seconds"}</strong>
                </p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition">
                  
                  Start Chat
                </button>
              </div>

              {/* Email */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-10 shadow-xl hover:shadow-2xl transition">
                <Mail className="w-14 h-14 text-purple-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-3">Email Us</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  We reply in <strong>under 1 hour</strong>
                </p>
                <button className="w-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 font-semibold py-4 rounded-xl transition">
                  support@yourapp.com
                </button>
              </div>

              {/* Phone */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-10 shadow-xl hover:shadow-2xl transition">
                <Phone className="w-14 h-14 text-green-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-3">Call Us</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Mon–Fri, 9AM–8PM EST
                </p>
                <button className="w-full border-2 border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 font-semibold py-4 rounded-xl transition">
                  +1 (555) 000-1234
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}