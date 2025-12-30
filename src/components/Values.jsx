export default function Values() {
  const values = [
    ["🌱", "Ethically Sourced", "Working with responsible coffee growers"],
    ["🤝", "Community Focused", "Supporting local partners and artists"],
    ["♻️", "Sustainable Choices", "Reducing waste wherever possible"]
  ]

  return (
    <section className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold mb-12 animate-fade-up">
          What We Care About
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {values.map(([icon, title, desc]) => (
            <div key={title} className="animate-fade-up">
              <div className="text-3xl">{icon}</div>
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
