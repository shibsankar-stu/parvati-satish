/**
 * Payment adapter.
 * The demo resolves instantly. Swap `simulatePayment` for Razorpay / Stripe / PayU
 * without changing Checkout.jsx — keep the same { ok, reference, error } shape.
 */
export async function simulatePayment({ amount, method, customer }) {
  await new Promise((r) => setTimeout(r, 650))
  if (!amount || amount <= 0) {
    return { ok: false, error: 'Invalid amount' }
  }
  return {
    ok: true,
    provider: 'demo',
    method,
    reference: `PAY-${Date.now().toString(36).toUpperCase()}`,
    amount,
    customerEmail: customer?.email || '',
  }
}

export async function chargeOrder(payload) {
  // Future: if (import.meta.env.VITE_RAZORPAY_KEY) return razorpayCheckout(payload)
  return simulatePayment(payload)
}
