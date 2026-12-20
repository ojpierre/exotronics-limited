export const categories = ["Laptops", "Printers", "Displays & Tablets", "Mobile & Audio", "Smart & Power", "Smart Living"] as const
export const quoteStates = ["NEW", "CONTACTED", "WON", "CLOSED"] as const
export const transitions = {
  PENDING: "PROCESSING",
  PROCESSING: "SHIPPED",
  SHIPPED: "DELIVERED",
} as const
export const lowStock = 5