export default function AnnouncementBar() {
  const items = [
    'Free shipping on orders above ₹999',
    'ISI-certified stoves & cookers',
    'Easy WhatsApp ordering',
    '7-day easy replacement',
    'Spare parts for popular mixer brands',
  ]

  return (
    <div className="relative overflow-hidden bg-ink text-cream">
      <div className="animate-marquee flex w-max gap-10 py-2 text-[11px] font-medium uppercase tracking-[0.18em]">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{item}</span>
            <span className="text-brass">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
