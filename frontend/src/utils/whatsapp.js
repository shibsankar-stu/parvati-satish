import { BUSINESS } from '../config'
import { formatCurrency } from './formatCurrency'

export function buildProductOrderMessage({ product, quantity = 1 }) {
  const qty = Number(quantity) || 1
  const total = product.price * qty
  return [
    `Hello ${BUSINESS.name},`,
    '',
    'I want to order:',
    '',
    `Product: ${product.name}`,
    `SKU: ${product.sku || product.id}`,
    `Quantity: ${qty}`,
    `Price: ${formatCurrency(product.price)}`,
    `Total: ${formatCurrency(total)}`,
    '',
    'Please confirm availability.',
  ].join('\n')
}

export function buildCartOrderMessage({ items, customer, totals }) {
  const lines = items.map(
    (item, i) =>
      `${i + 1}. ${item.name} × ${item.quantity} — ${formatCurrency(item.price * item.quantity)}`
  )

  const parts = [
    `Hello ${BUSINESS.name},`,
    '',
    'I would like to place an order:',
    '',
    ...lines,
    '',
    `Subtotal: ${formatCurrency(totals.subtotal)}`,
    `Shipping: ${totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}`,
    `Total: ${formatCurrency(totals.total)}`,
  ]

  if (customer?.name) {
    parts.push(
      '',
      'Customer details:',
      `Name: ${customer.name}`,
      customer.phone ? `Phone: ${customer.phone}` : '',
      customer.address ? `Address: ${customer.address}` : '',
      customer.city ? `City: ${customer.city}, ${customer.state || ''} ${customer.pincode || ''}`.trim() : ''
    )
  }

  parts.push('', 'Please confirm availability and delivery time.')
  return parts.filter(Boolean).join('\n')
}

export function openWhatsApp(message, phone = BUSINESS.whatsapp) {
  const url = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

export function openWhatsAppChat(preset) {
  const message = preset || `Hello ${BUSINESS.name}, I have a question about your kitchen products.`
  openWhatsApp(message)
}
