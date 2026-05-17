import { motion } from 'framer-motion'
import profile from '../assets/profile.jpg.jpeg'
export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl w-full">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Frontend
            <span className="text-blue-500"> Developer</span>
          </motion.h1>

          <p className="text-zinc-400 mt-6 text-lg leading-8">
            I build modern responsive web applications using React,
            TypeScript and Tailwind CSS.
          </p>

          <button className="mt-8 bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl">
            Hire Me
          </button>
        </div>

        <div className="flex justify-center">
          {/* <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                     alt="developer"
            className="w-[350px] h-[350px] object-cover rounded-full border-4 border-blue-500"
          /> */}
          <img
  src={profile}
  alt="profile"
  className="w-[350px] h-[350px] rounded-full object-cover"
/>
        </div>
      </div>
    </section>
  )
}