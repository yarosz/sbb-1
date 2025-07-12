import ProductCard from "@/components/product-card"

export default function OrderPage() {
  const products = [
    {
      id: 1,
      name: "Light Roast",
      description: "Bright and vibrant with floral notes and citrus acidity. Sourced from Ethiopian highlands.",
      price: 18,
      image: "/images/light-roast.png",
    },
    {
      id: 2,
      name: "Medium Roast",
      description: "Balanced and smooth with notes of chocolate, caramel and a hint of nuttiness. Colombian beans.",
      price: 18,
      image: "/images/medium-roast.png",
    },
    {
      id: 3,
      name: "Dark Roast",
      description:
        "Bold and rich with deep chocolate notes and a smoky finish. A blend of Indonesian and Brazilian beans.",
      price: 18,
      image: "/images/dark-roast.png",
    },
    {
      id: 4,
      name: "Espresso Blend",
      description: "Crafted specifically for espresso with notes of dark chocolate, caramel, and a syrupy body.",
      price: 20,
      image: "/images/espresso-blend.png",
    },
  ]

  return (
    <main className="flex flex-col min-h-screen py-12">
      <div className="container px-4 md:px-6">
        <h1 className="text-3xl font-serif text-charcoal mb-2">Our Roasts</h1>
        <p className="text-brown-dark mb-10 max-w-2xl">
          All of our coffee is roasted to order and shipped within 24 hours to ensure maximum freshness. Each bag
          contains 12oz (340g) of whole bean coffee.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  )
}
