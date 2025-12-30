export default function MenuHighlights() {
  const items = [
    {
      title: "Signature Espresso",
      desc: "Rich, balanced, and carefully extracted.",
      img: "/espresso.jpg"
    },
    {
      title: "Handcrafted Lattes",
      desc: "Smooth milk with beautifully crafted foam.",
      img: "/latte.jpg"
    },
    {
      title: "Fresh Pastries",
      desc: "Baked daily by local artisans.",
      img: "/pastry.jpg"
    }
  ]

  return (
    <section className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-12 animate-fade-up">
          Menu Highlights
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map(item => (
            <div key={item.title} className="group overflow-hidden rounded-xl">
              <img
                src={item.img}
                alt={item.title}
                className="h-64 w-full object-cover group-hover:scale-105 transition"
              />
              <div className="p-5 bg-white">
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
