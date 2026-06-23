export type LineItem = {
  id: string
  description: string
  unitPrice: number
  quantity: number
}

export type QuotationData = {
  // Document meta
  docTitle: string
  copyLabel: string
  docDate: string
  docNumber: string

  // Seller
  sellerName: string
  sellerAddress: string
  sellerEmail: string
  sellerPhone: string

  // Customer
  customerName: string
  customerAddress: string
  customerTaxId: string
  customerContact: string
  customerPhone: string
  customerEmail: string

  // Items
  items: LineItem[]

  // Tax
  vatRate: number // percent, e.g. 7 or 0

  // Remark + payment
  remark: string
  remarkNote: string
  paymentTitle: string
  paymentMethod: string
  bankName: string
  bankAccountName: string
  bankAccountNumber: string

  // Signatures
  billerLabel: string
  billerName: string
  billerSignature: string // data URL of the hand-drawn signature
  billerDate: string
  customerApproveLabel: string
  customerDate: string
}

export function lineTotal(item: LineItem): number {
  return item.unitPrice * item.quantity
}

export function subtotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + lineTotal(item), 0)
}

export function vatAmount(items: LineItem[], vatRate: number): number {
  return (subtotal(items) * vatRate) / 100
}

export function grandTotal(items: LineItem[], vatRate: number): number {
  return subtotal(items) + vatAmount(items, vatRate)
}

export function formatMoney(value: number): string {
  return value.toLocaleString('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
