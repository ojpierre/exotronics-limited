"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, MapPin, Edit2, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addAddress, deleteAddress } from "@/app/actions/account"
import { toast } from "sonner"

export function AddressesList({ addresses }: { addresses: any[] }) {
  const [selectedAddress, setSelectedAddress] = useState<string | null>(
    addresses.find(a => a.isDefault === "true")?.id || addresses[0]?.id || null
  )
  const [isAdding, setIsAdding] = useState(false)
  const [isPending, setIsPending] = useState(false)

  async function handleAdd(formData: FormData) {
    setIsPending(true)
    try {
      await addAddress(formData)
      toast.success("Address added successfully")
      setIsAdding(false)
    } catch (err) {
      toast.error("Failed to add address")
    } finally {
      setIsPending(false)
    }
  }

  async function handleDelete(id: string) {
    if (confirm("Are you sure you want to delete this address?")) {
      try {
        await deleteAddress(id)
        toast.success("Address deleted")
      } catch (err) {
        toast.error("Failed to delete address")
      }
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-2xl">Saved Addresses</h2>
        <Button 
          variant="outline" 
          onClick={() => setIsAdding(true)}
          className="gap-2 text-sm tracking-[0.1em] uppercase bg-transparent"
        >
          <Plus className="h-4 w-4" />
          Add New
        </Button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-8"
          >
            <div className="border border-border p-6 relative">
              <button 
                onClick={() => setIsAdding(false)}
                className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-serif text-lg mb-6">Add New Address</h3>
              <form action={handleAdd} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="label">Address Label (e.g., Home, Office)</Label>
                    <Input id="label" name="label" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" required className="mt-2" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="street">Street Address</Label>
                  <Input id="street" name="street" required className="mt-2" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="state">State/Region</Label>
                    <Input id="state" name="state" required className="mt-2" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="zip">ZIP / Postal Code</Label>
                    <Input id="zip" name="zip" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" name="country" required className="mt-2" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" className="mt-2" />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input type="checkbox" id="isDefault" name="isDefault" value="true" className="rounded border-border text-foreground focus:ring-foreground" />
                  <Label htmlFor="isDefault">Set as default shipping address</Label>
                </div>
                <div className="pt-4">
                  <Button type="submit" disabled={isPending} className="px-8 py-6 text-sm tracking-[0.15em] uppercase">
                    {isPending ? "Saving..." : "Save Address"}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid sm:grid-cols-2 gap-6">
        {addresses.length === 0 && !isAdding && (
          <p className="text-muted-foreground col-span-2 py-8 text-center border border-dashed border-border">
            You don't have any saved addresses yet.
          </p>
        )}
        
        {addresses.map((address, index) => (
          <motion.div
            key={address.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`relative border p-6 transition-colors cursor-pointer ${
              selectedAddress === address.id || address.isDefault === "true"
                ? "border-foreground"
                : "border-border hover:border-foreground/50"
            }`}
            onClick={() => setSelectedAddress(address.id)}
          >
            {address.isDefault === "true" && (
              <span className="absolute top-4 right-4 text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                Default
              </span>
            )}

            <div className="flex items-start gap-3 mb-4">
              <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
              <span className="text-sm font-medium">{address.label}</span>
            </div>

            <div className="text-sm text-muted-foreground space-y-1 ml-7">
              <p>{address.name}</p>
              <p>{address.street}</p>
              <p>
                {address.city}, {address.state} {address.zip}
              </p>
              <p>{address.country}</p>
              {address.phone && <p className="pt-2">{address.phone}</p>}
            </div>

            <div className="flex gap-4 mt-6 ml-7">
              <button 
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  alert("Edit functionality not implemented in demo")
                }}
              >
                <Edit2 className="h-3 w-3" />
                Edit
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  handleDelete(address.id)
                }}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-red-600 transition-colors"
              >
                <Trash2 className="h-3 w-3" />
                Remove
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
