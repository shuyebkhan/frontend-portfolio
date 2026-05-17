import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold">Projects</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <ProjectCard
          title="Travel Dashboard"
          description="Modern travel booking dashboard UI."
          tech="React + TypeScript"
        />

        <ProjectCard
          title="Payment Module"
          description="Responsive payment management system."
          tech="Tailwind CSS"
        />

        <ProjectCard
          title="Admin Panel"
          description="Analytics admin panel with charts."
          tech="React Query"
        />
      </div>
    </section>
  )
}