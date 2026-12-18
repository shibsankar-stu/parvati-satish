import { BUSINESS } from '../config'
import { formatCurrency } from './formatCurrency'

export function buildEmailOrder({ customer = {}, items = [], totals = {}, note = '' }) {
  const lines = items.map(
    (item, i) =>
      `${i + 1}. ${item.name}\n   Qty: ${item.quantity}  |  Price: ${formatCurrency(item.price)}  |  Line: ${formatCurrency(item.price * item.quantity)}`
  )

  const body = [
    `New order enquiry — ${BUSINESS.name}`,
    '',
    'Customer',
    `Name: ${customer.name || '—'}`,
    `Phone: ${customer.phone || '—'}`,
    `Email: ${customer.email || '—'}`,
    customer.address
      ? `Address: ${customer.address}, ${customer.city || ''} ${customer.state || ''} ${customer.pincode || ''}`.trim()
      : '',
    '',
    'Items',
    ...lines,
    '',
    `Subtotal: ${formatCurrency(totals.subtotal || 0)}`,
    `Shipping: ${totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping || 0)}`,
    `Total: ${formatCurrency(totals.total || 0)}`,
    note ? `\nNote: ${note}` : '',
    '',
    'Please confirm this order.',
  ]
    .filter((line) => line !== '')
    .join('\n')

  return {
    to: BUSINESS.email,
    subject: `Order enquiry — ${customer.name || 'Customer'} — ${BUSINESS.name}`,
    body,
  }
}

export function openEmailOrder(payload) {
  const { to, subject, body } = buildEmailOrder(payload)
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.location.href = href
}

export function openSupportEmail() {
  const href = `mailto:${BUSINESS.supportEmail}?subject=${encodeURIComponent(`Enquiry — ${BUSINESS.name}`)}`
  window.location.href = href
}
