export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold">About Me</h1>

      <p className="text-zinc-400 mt-8 leading-8 text-lg">
        I am a frontend developer specialized in React, TypeScript,
        Tailwind CSS, Zustand, React Query and responsive UI development.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-3xl font-bold">2+</h2>
          <p className="text-zinc-400 mt-2">Years Experience</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-3xl font-bold">20+</h2>
          <p className="text-zinc-400 mt-2">Projects</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-3xl font-bold">100%</h2>
          <p className="text-zinc-400 mt-2">Responsive Design</p>
        </div>
      </div>
    </section>
  )
}