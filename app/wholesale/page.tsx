import WholesaleForm from "@/components/wholesale-form"

export default function WholesalePage() {
  return (
    <main className="flex flex-col min-h-screen py-24">
      <div className="container px-4 md:px-6 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-serif text-charcoal mb-4">Become a Wholesale Partner</h1>
          <p className="text-brown-dark max-w-2xl mx-auto">
            Join our community of cafes, co-ops, and independent grocers who serve Sabbatical Coffee. Fill out the form
            below and our team will get back to you within 48 hours.
          </p>
        </div>

        <div className="bg-cream p-6 md:p-10 rounded-lg">
          <WholesaleForm />
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <h3 className="text-xl font-serif text-charcoal mb-3">Flexible Ordering</h3>
            <p className="text-brown-dark">
              Order as needed or set up recurring deliveries. We work with your business model and volume requirements.
            </p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-serif text-charcoal mb-3">Training & Support</h3>
            <p className="text-brown-dark">
              We offer barista training, equipment guidance, and ongoing support to ensure you get the most from our
              beans.
            </p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-serif text-charcoal mb-3">Custom Blends</h3>
            <p className="text-brown-dark">
              Looking for something unique? We can develop custom blends exclusively for your business.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
