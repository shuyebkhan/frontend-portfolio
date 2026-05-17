import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 border-b border-zinc-800 sticky top-0 bg-black/80 backdrop-blur-md z-50">
      <h1 className="text-2xl font-bold">Portfolio</h1>

      <div className="flex gap-6 text-sm md:text-base">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  )
}