
export default function Features() {
  const items = [
    ["☕", "Specialty Coffee", "Ethically sourced, expertly brewed"],
    ["🥐", "Fresh Pastries", "Baked daily by local partners"],
    ["💻", "Work‑Friendly", "Fast Wi‑Fi & quiet corners"]
  ]
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {items.map(([icon, title, desc]) => (
          <div key={title} className="animate-fade-up">
            <div className="text-3xl">{icon}</div>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-2 text-gray-600 text-sm">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
