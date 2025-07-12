import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-12">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl mb-4">Sabbatical Coffee</h3>
            <p className="text-cream/80 max-w-xs">
              Ethically sourced, carefully roasted coffee for those who appreciate craft and quality.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-xl mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <a href="mailto:hello@sabbaticalcoffee.com" className="text-cream/80 hover:text-cream">
                  hello@sabbaticalcoffee.com
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <a href="tel:+15551234567" className="text-cream/80 hover:text-cream">
                  (555) 123-4567
                </a>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-cream/80">123 Roast Ave, Portland, OR 97201</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-serif text-xl mb-4">Hours</h3>
            <p className="text-cream/80">
              Monday - Friday: 8am - 4pm
              <br />
              Saturday: 9am - 2pm
              <br />
              Sunday: Closed
            </p>
          </div>
        </div>
        <div className="border-t border-cream/20 mt-8 pt-8 text-center text-cream/60 text-sm">
          © {new Date().getFullYear()} Sabbatical Coffee. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
