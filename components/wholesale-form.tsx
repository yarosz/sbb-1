"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckCircle2, Loader2 } from "lucide-react"

const formSchema = z.object({
  businessName: z.string().min(2, { message: "Business name is required" }),
  businessType: z.enum(["cafe", "restaurant", "grocery", "coop", "other"]),
  contactName: z.string().min(2, { message: "Contact name is required" }),
  email: z.string().email({ message: "Valid email is required" }),
  phone: z.string().min(10, { message: "Valid phone number is required" }),
  address: z.string().min(5, { message: "Address is required" }),
  city: z.string().min(2, { message: "City is required" }),
  state: z.string().min(2, { message: "State is required" }),
  zip: z.string().min(5, { message: "ZIP code is required" }),
  currentSupplier: z.string().optional(),
  volumeNeeded: z.enum(["1-5", "6-10", "11-20", "21-50", "50+"]),
  message: z.string().optional(),
  interests: z.array(z.string()).optional(),
  howHeard: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

export default function WholesaleForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessType: "cafe",
      volumeNeeded: "1-5",
      interests: [],
    },
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setError(null)

    try {
      // In a real application, this would call a server action to submit the form
      // await submitWholesaleInquiry(data)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setIsSubmitted(true)
      reset()
    } catch (err) {
      setError("There was an error submitting your inquiry. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle2 className="h-16 w-16 text-brown mx-auto mb-4" />
        <h3 className="text-2xl font-serif text-charcoal mb-2">Thank You!</h3>
        <p className="text-brown-dark mb-6">
          Your wholesale inquiry has been submitted successfully. Our team will contact you within 48 hours to discuss
          next steps.
        </p>
        <Button onClick={() => setIsSubmitted(false)} className="bg-charcoal text-cream hover:bg-charcoal/90">
          Submit Another Inquiry
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">{error}</div>}

      <div className="space-y-4">
        <h3 className="text-xl font-serif text-charcoal">Business Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="businessName">Business Name *</Label>
            <Input
              id="businessName"
              {...register("businessName")}
              className={errors.businessName ? "border-red-300" : ""}
            />
            {errors.businessName && <p className="text-red-500 text-sm">{errors.businessName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="businessType">Business Type *</Label>
            <Select defaultValue="cafe" {...register("businessType")}>
              <SelectTrigger>
                <SelectValue placeholder="Select business type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cafe">Café</SelectItem>
                <SelectItem value="restaurant">Restaurant</SelectItem>
                <SelectItem value="grocery">Independent Grocer</SelectItem>
                <SelectItem value="coop">Co-op</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-serif text-charcoal">Contact Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contactName">Contact Name *</Label>
            <Input
              id="contactName"
              {...register("contactName")}
              className={errors.contactName ? "border-red-300" : ""}
            />
            {errors.contactName && <p className="text-red-500 text-sm">{errors.contactName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input id="email" type="email" {...register("email")} className={errors.email ? "border-red-300" : ""} />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input id="phone" type="tel" {...register("phone")} className={errors.phone ? "border-red-300" : ""} />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Street Address *</Label>
          <Input id="address" {...register("address")} className={errors.address ? "border-red-300" : ""} />
          {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input id="city" {...register("city")} className={errors.city ? "border-red-300" : ""} />
            {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="state">State *</Label>
            <Input id="state" {...register("state")} className={errors.state ? "border-red-300" : ""} />
            {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="zip">ZIP Code *</Label>
            <Input id="zip" {...register("zip")} className={errors.zip ? "border-red-300" : ""} />
            {errors.zip && <p className="text-red-500 text-sm">{errors.zip.message}</p>}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-serif text-charcoal">Coffee Needs</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="currentSupplier">Current Coffee Supplier (if any)</Label>
            <Input id="currentSupplier" {...register("currentSupplier")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="volumeNeeded">Estimated Volume Needed (lbs/week) *</Label>
            <Select defaultValue="1-5" {...register("volumeNeeded")}>
              <SelectTrigger>
                <SelectValue placeholder="Select volume" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-5">1-5 lbs</SelectItem>
                <SelectItem value="6-10">6-10 lbs</SelectItem>
                <SelectItem value="11-20">11-20 lbs</SelectItem>
                <SelectItem value="21-50">21-50 lbs</SelectItem>
                <SelectItem value="50+">50+ lbs</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>I'm interested in: (select all that apply)</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="regular-coffee" value="regular-coffee" {...register("interests")} />
              <Label htmlFor="regular-coffee" className="font-normal">
                Regular Coffee Offerings
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="espresso" value="espresso" {...register("interests")} />
              <Label htmlFor="espresso" className="font-normal">
                Espresso Blends
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="seasonal" value="seasonal" {...register("interests")} />
              <Label htmlFor="seasonal" className="font-normal">
                Seasonal Offerings
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="custom-blend" value="custom-blend" {...register("interests")} />
              <Label htmlFor="custom-blend" className="font-normal">
                Custom Blend Development
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="training" value="training" {...register("interests")} />
              <Label htmlFor="training" className="font-normal">
                Barista Training
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="equipment" value="equipment" {...register("interests")} />
              <Label htmlFor="equipment" className="font-normal">
                Equipment Consultation
              </Label>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Additional Information</Label>
          <Textarea
            id="message"
            {...register("message")}
            placeholder="Tell us about your business, specific needs, or any questions you have."
            className="h-32"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="howHeard">How did you hear about us?</Label>
          <Input id="howHeard" {...register("howHeard")} />
        </div>
      </div>

      <Button type="submit" className="w-full bg-brown text-cream hover:bg-brown/90" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Inquiry"
        )}
      </Button>
    </form>
  )
}
