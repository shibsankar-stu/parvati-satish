export default function Shipping() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-copper">Policy</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Shipping</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-ink-soft">
        <p>Orders pack from Shyambazar, Kolkata. Place before 3 PM on a working day and it usually leaves the same evening.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Free shipping on orders of ₹999 and above.</li>
          <li>₹79 flat below that, anywhere in India.</li>
          <li>Kolkata & Howrah: 1–2 working days.</li>
          <li>Metro cities: 2–4 working days.</li>
          <li>Rest of India: 3–6 working days after confirmation.</li>
        </ul>
        <p>
          You will receive the courier name and AWB on WhatsApp once the parcel is handed over. Glass-top hobs and cookers
          ship in double-wall cartons with corner guards.
        </p>
      </div>
    </div>
  )
}
