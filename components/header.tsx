import Link from "next/link"
import Image from "next/image"

export default function Header() {
  return (
    <header className="w-full py-4 absolute top-0 z-50">
      <div className="container px-4 md:px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image src="/images/logo.png" alt="Sabbatical Coffee" width={180} height={40} className="h-10 w-auto" />
        </Link>
        <nav className="hidden md:flex space-x-8">
          <Link href="/" className="text-cream hover:text-cream/80 transition-colors">
            Home
          </Link>
          <Link href="/order" className="text-cream hover:text-cream/80 transition-colors">
            Order
          </Link>
          <Link href="/wholesale" className="text-cream hover:text-cream/80 transition-colors">
            Wholesale
          </Link>
        </nav>
        <div className="md:hidden">{/* Mobile menu button would go here */}</div>
      </div>
    </header>
  )
}
