import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import TestimonialSlider from "@/components/testimonial-slider"

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/the-ritual-of-the-pour.png"
            alt="The ritual of the pour - artisanal coffee brewing"
            fill
            className="object-cover brightness-[0.85]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
        </div>
        <div className="container relative z-10 text-center px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-serif font-light text-cream mb-4">Time Well Roasted.</h1>
          <p className="text-lg md:text-xl text-cream max-w-2xl mx-auto mb-8">
            Sabbatical Coffee sources the world's best beans so you can focus on craft, connection, and community.
          </p>
          <Button asChild className="bg-cream text-charcoal hover:bg-cream/90">
            <Link href="/order">
              Browse Roasts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Three Column Section */}
      <section className="py-20 bg-cream">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center">
              <h3 className="text-2xl font-serif text-charcoal mb-4">Our Sourcing</h3>
              <p className="text-brown-dark">
                We partner directly with small farms across the globe, ensuring fair compensation and sustainable
                practices. Each bean is carefully selected for its unique character and quality.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <h3 className="text-2xl font-serif text-charcoal mb-4">Our Roast Philosophy</h3>
              <p className="text-brown-dark">
                Patience is our virtue. We roast in small batches, taking the time to develop complex flavors while
                preserving the bean's natural characteristics. No shortcuts, just craft.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <h3 className="text-2xl font-serif text-charcoal mb-4">Who We Serve</h3>
              <p className="text-brown-dark">
                We proudly supply cafes, co-ops, and independent grocers who share our values of quality, community, and
                ethical sourcing. Join our growing family of partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-serif text-charcoal text-center mb-12">What Our Partners Say</h2>
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brown-light">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-serif text-charcoal mb-6">Ready to elevate your coffee offering?</h2>
          <Button asChild size="lg" className="bg-charcoal text-cream hover:bg-charcoal/90">
            <Link href="/order">
              Browse Our Roasts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
