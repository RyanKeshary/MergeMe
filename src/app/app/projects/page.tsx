"use client"
import * as React from "react"
import { FilterBar } from "@/components/app/FilterBar"
import { ProjectCard } from "@/components/app/ProjectCard"
import { Button } from "@/components/ui/Button"
import { Plus } from "lucide-react"
import Link from "next/link"

export default function ProjectsPage() {
  const [filters, setFilters] = React.useState({ department: "", semester: "", skill: "", status: "" })
  const [projects, setProjects] = React.useState<any[]>([])
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true)
      try {
        const query = new URLSearchParams()
        if (filters.department) query.append("department", filters.department)
        if (filters.semester) query.append("semester", filters.semester)
        if (filters.skill) query.append("skill", filters.skill)
        if (filters.status) query.append("status", filters.status)

        const res = await fetch(`/api/projects?${query.toString()}`)
        if (res.ok) {
          const data = await res.json()
          setProjects(data)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    
    fetchProjects()
  }, [filters])

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Help Wanted</h1>
          <p className="text-gray-400">Discover and apply to projects needing your exact skills.</p>
        </div>
        <Link href="/app/projects/new">
          <Button className="w-full md:w-auto">
            <Plus size={18} className="mr-2" />
            Post Project
          </Button>
        </Link>
      </div>

      <FilterBar filters={filters} onChange={setFilters} availableSkills={["React", "Node.js", "Python", "Figma", "AWS"]} />

      {isLoading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 rounded-full border-2 border-neonGreen border-t-transparent animate-spin" />
        </div>
      ) : projects.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center p-12 bg-[#111] border border-[#222] border-dashed rounded-xl">
          <p className="text-gray-500">No projects match your current filters.</p>
          <Button variant="ghost" onClick={() => setFilters({ department: "", semester: "", skill: "", status: "" })} className="mt-4 text-neonGreen">
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
