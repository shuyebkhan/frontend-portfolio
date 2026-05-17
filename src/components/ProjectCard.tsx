type ProjectCardProps = {
  title: string
  description: string
  tech: string
}

export default function ProjectCard({
  title,
  description,
  tech,
}: ProjectCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:scale-105 duration-300">
      <h2 className="text-2xl font-bold">{title}</h2>

      <p className="text-zinc-400 mt-3">{description}</p>

      <div className="mt-4">
        <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">
          {tech}
        </span>
      </div>
    </div>
  )
}