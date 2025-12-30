
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-semibold tracking-wide">Atlantic Brew</span>
        <div className="hidden md:flex gap-6 text-sm">
          <a href="#about" className="hover:opacity-70">About</a>
          <a href="#gallery" className="hover:opacity-70">Gallery</a>
          <a href="#contact" className="hover:opacity-70">Contact</a>
        </div>
      </div>
    </nav>
  )
}
