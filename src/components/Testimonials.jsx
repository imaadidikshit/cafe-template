
export default function Testimonials() {
  const reviews = [
    ["Alex M.", "Beautiful space and consistently great coffee."],
    ["Sarah T.", "My favorite spot to work and unwind."],
    ["Daniel R.", "Calm atmosphere, friendly staff, amazing brews."]
  ]
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold mb-12 animate-fade-up">What Guests Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map(([name, text]) => (
            <div key={name} className="bg-white p-6 rounded-xl shadow-sm animate-fade-up">
              <p className="text-gray-600">“{text}”</p>
              <p className="mt-4 font-medium">{name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
