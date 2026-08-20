export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen bg-orange-100/40 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 sm:text-sm">
            Customer Service
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Shipping Policy
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
            We want your shopping experience to be simple and convenient. Here
            is everything you need to know about how we process and deliver
            your orders.
          </p>
        </div>

        {/* Policy Content */}
        <div className="mt-12 space-y-6">
          {/* Order Processing */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Order Processing
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Orders are usually processed within 1–2 business days after your
              order has been successfully placed. Orders placed on weekends or
              public holidays may be processed on the next business day.
            </p>
          </section>

          {/* Shipping Time */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Shipping & Delivery Time
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Delivery times depend on your location and the shipping method
              available at checkout. Estimated delivery times are provided
              during the ordering process.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-orange-50 p-5">
                <h3 className="font-semibold text-gray-900">
                  Domestic Orders
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Orders within Pakistan are generally delivered within
                  3–7 business days.
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-5">
                <h3 className="font-semibold text-gray-900">
                  International Orders
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  International delivery times vary depending on the
                  destination and available shipping service.
                </p>
              </div>
            </div>
          </section>

          {/* Shipping Charges */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Shipping Charges
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Shipping charges may vary depending on your delivery location,
              order size, and the shipping method selected. Any applicable
              shipping charges will be displayed during checkout before you
              complete your purchase.
            </p>
          </section>

          {/* Tracking */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Order Tracking
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Once your order has been shipped, tracking information may be
              provided so you can follow the progress of your delivery. If
              tracking information is available, it will be shared with you
              through the contact details provided during checkout.
            </p>
          </section>

          {/* Delays */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Shipping Delays
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              While we work to deliver orders within the estimated timeframe,
              unexpected delays may occur because of weather, public holidays,
              courier issues, customs procedures, or other circumstances beyond
              our control.
            </p>
          </section>

          {/* Incorrect Address */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Incorrect or Incomplete Address
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Please make sure your shipping information is correct before
              placing your order. We are not responsible for delays or failed
              deliveries caused by incorrect or incomplete shipping details
              provided by the customer.
            </p>
          </section>

          {/* International Shipping */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              International Shipping
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              International shipping may be available to selected destinations.
              Customers are responsible for any customs duties, taxes, or
              additional charges that may apply to international shipments.
            </p>
          </section>

          {/* Contact */}
          <section className="rounded-2xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Need Help?
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              If you have questions about your order or delivery, our support
              team is happy to help. Please visit our Contact Us page and send
              us your order details and we will assist you as soon as possible.
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <p className="mt-10 text-center text-xs text-gray-500">
          Last updated: August 2026
        </p>
      </div>
    </main>
  );
}