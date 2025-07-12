"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MinusCircle, PlusCircle } from "lucide-react"

interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
}

export default function ProductCard({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [purchaseType, setPurchaseType] = useState("one-time")

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  const increaseQuantity = () => {
    setQuantity(quantity + 1)
  }

  return (
    <div className="bg-white border border-brown-light/30 rounded-lg overflow-hidden flex flex-col">
      <div className="relative h-48">
        <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-xl font-serif text-charcoal">{product.name}</h3>
        <p className="text-brown-dark text-sm mt-2 flex-1">{product.description}</p>
        <p className="text-charcoal font-semibold mt-4">${product.price.toFixed(2)}</p>

        <div className="mt-4 space-y-3">
          <Select defaultValue={purchaseType} onValueChange={setPurchaseType}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Purchase Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one-time">One-Time Purchase</SelectItem>
              <SelectItem value="monthly">Monthly Subscription</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center justify-between">
            <span className="text-sm text-charcoal">Quantity:</span>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={decreaseQuantity}
                className="h-8 w-8 text-brown-dark hover:text-charcoal"
              >
                <MinusCircle className="h-5 w-5" />
                <span className="sr-only">Decrease quantity</span>
              </Button>
              <span className="w-6 text-center">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={increaseQuantity}
                className="h-8 w-8 text-brown-dark hover:text-charcoal"
              >
                <PlusCircle className="h-5 w-5" />
                <span className="sr-only">Increase quantity</span>
              </Button>
            </div>
          </div>

          <Button className="w-full bg-brown text-cream hover:bg-brown/90">Add to Cart</Button>
        </div>
      </div>
    </div>
  )
}
