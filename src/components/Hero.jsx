
export default function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
        className="absolute inset-0 w-full h-full object-cover animate-slow-zoom"
        alt="Cafe coffee"
      />
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-40 text-white animate-fade-up">
        <h1 className="text-4xl md:text-6xl font-semibold max-w-3xl">
          Crafted Coffee. Thoughtful Spaces.
        </h1>
        <p className="mt-6 max-w-xl text-gray-200">
          A modern neighborhood café serving specialty coffee, fresh pastries,
          and calm spaces to connect or focus.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#contact" className="px-6 py-3 bg-white text-black rounded-md">
            Visit Us
          </a>
          <a href="#gallery" className="px-6 py-3 border border-white rounded-md">
            Explore
          </a>
        </div>
      </div>
    </section>
  )
}
