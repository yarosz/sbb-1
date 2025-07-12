"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TestimonialSlider() {
  const testimonials = [
    {
      id: 1,
      quote:
        "Sabbatical Coffee has transformed our cafe's offering. Our customers can taste the difference, and it's brought them back day after day.",
      author: "Emma Chen",
      role: "Owner, Daybreak Cafe",
    },
    {
      id: 2,
      quote:
        "The consistency and quality of Sabbatical's roasts are unmatched. Their commitment to ethical sourcing aligns perfectly with our co-op's values.",
      author: "Marcus Johnson",
      role: "Buyer, Community Food Co-op",
    },
    {
      id: 3,
      quote:
        "Working with Sabbatical has been a game-changer for our grocery. Their beans fly off the shelves, and their team is incredibly supportive.",
      author: "Sophia Rodriguez",
      role: "Manager, Urban Provisions",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))
  }

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="bg-cream/50 p-8 md:p-12 rounded-lg">
        <blockquote className="text-lg md:text-xl text-charcoal italic mb-6">
          "{testimonials[currentIndex].quote}"
        </blockquote>
        <div className="flex items-center">
          <div>
            <p className="font-semibold text-charcoal">{testimonials[currentIndex].author}</p>
            <p className="text-brown-dark">{testimonials[currentIndex].role}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-6 space-x-2">
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          className="bg-white border-brown-light text-charcoal hover:bg-cream"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Previous testimonial</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          className="bg-white border-brown-light text-charcoal hover:bg-cream"
        >
          <ChevronRight className="h-4 w-4" />
          <span className="sr-only">Next testimonial</span>
        </Button>
      </div>
    </div>
  )
}
