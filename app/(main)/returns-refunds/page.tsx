export default function ReturnsRefundsPage() {
  return (
    <main className="min-h-screen bg-orange-100/40 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 sm:text-sm">
            Customer Service
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Returns & Refunds
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
            We want you to be happy with your purchase. If something does not
            work out, here is everything you need to know about returns,
            exchanges, and refunds.
          </p>
        </div>

        {/* Policy Content */}
        <div className="mt-12 space-y-6">
          {/* Return Period */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Return Period
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              We accept eligible returns within 30 days of delivery. To be
              eligible for a return, the item must be unused, in its original
              condition, and returned with its original packaging and
              accessories.
            </p>
          </section>

          {/* Eligible Items */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Return Eligibility
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Before sending an item back, please make sure it meets the
              following conditions:
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600 sm:text-base">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                The return request is made within 30 days of delivery.
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                The product is unused and in its original condition.
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                Original packaging, accessories, and included items are
                returned where applicable.
              </li>

              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                The product has not been damaged due to misuse or improper
                handling.
              </li>
            </ul>
          </section>

          {/* Non-Returnable Items */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Non-Returnable Items
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Certain products may not be eligible for return because of their
              nature or condition. These may include products that have been
              used, damaged after delivery, altered, or returned without their
              original packaging.
            </p>

            <div className="mt-6 rounded-xl bg-rose-50 p-5">
              <p className="text-sm leading-6 text-gray-700">
                If you are unsure whether your product is eligible for a
                return, please contact our support team before sending it back.
              </p>
            </div>
          </section>

          {/* Damaged or Incorrect Items */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Damaged or Incorrect Items
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              If you receive a damaged, defective, or incorrect product, please
              contact us as soon as possible after delivery. Include your order
              number and clear photographs of the item so our team can review
              the issue and help resolve it.
            </p>
          </section>

          {/* Return Process */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              How to Request a Return
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-orange-50 p-5">
                <p className="text-sm font-bold text-orange-600">01</p>

                <h3 className="mt-2 font-semibold text-gray-900">
                  Contact Us
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Contact our support team with your order details and reason
                  for the return.
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-5">
                <p className="text-sm font-bold text-blue-600">02</p>

                <h3 className="mt-2 font-semibold text-gray-900">
                  Get Approval
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Our team will review your request and provide return
                  instructions if approved.
                </p>
              </div>

              <div className="rounded-xl bg-rose-50 p-5">
                <p className="text-sm font-bold text-rose-600">03</p>

                <h3 className="mt-2 font-semibold text-gray-900">
                  Send It Back
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Carefully package the item and return it according to the
                  instructions provided by our team.
                </p>
              </div>
            </div>
          </section>

          {/* Refunds */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Refunds
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Once your returned item has been received and inspected, we will
              notify you about the status of your refund. If the return is
              approved, the refund will be processed using the original payment
              method whenever possible.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Please allow additional processing time for the refund to appear
              in your account, depending on your bank or payment provider.
            </p>
          </section>

          {/* Return Shipping */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Return Shipping
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Return shipping costs may depend on the reason for the return.
              If the product is defective, damaged during delivery, or the
              wrong item was sent, we may assist with the return shipping
              arrangements.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              For returns due to a change of mind or other customer-related
              reasons, the customer may be responsible for the return shipping
              costs.
            </p>
          </section>

          {/* Exchanges */}
          <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Exchanges
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Exchanges may be available for eligible products depending on
              stock availability. If the requested replacement is unavailable,
              we may offer an alternative solution or refund where applicable.
            </p>
          </section>

          {/* Contact */}
          <section className="rounded-2xl border border-orange-200 bg-orange-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Need Help With a Return?
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              If you have questions about a return or refund, please visit our
              Contact Us page and provide your order details. Our support team
              will be happy to help you with the next steps.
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