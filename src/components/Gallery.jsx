
export default function Gallery() {
  const images = [
     "/cafe-1.jpg",
     "/cafe-2.jpg",
     "/cafe-3.jpg",
     "/cafe-4.jpg"
  ]
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-10 animate-fade-up">Inside the Café</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Cafe scene"
              className="h-56 w-full object-cover rounded-lg hover:scale-105 transition"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
