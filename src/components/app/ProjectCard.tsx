"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { formatRelativeTime } from "@/lib/utils"
import { Clock, Users } from "lucide-react"

export interface ProjectType {
  id: string
  title: string
  description: string
  createdAt: Date | string
  owner: {
    name: string
    image: string | null
  }
  requiredSkills: { name: string; weight: number }[]
  _count: {
    applicants: number
  }
}

export function ProjectCard({ project }: { project: ProjectType }) {
  return (
    <Card className="hover:border-neonGreen/50 transition-colors bg-[#111] overflow-hidden group">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="text-xl text-white group-hover:text-neonGreen transition-colors">
            {project.title}
          </CardTitle>
          <div className="flex -space-x-2">
            {/* Show owner image or initial */}
            <div className="w-8 h-8 rounded-full border-2 border-[#111] bg-[#222] flex items-center justify-center text-xs font-bold text-white overflow-hidden">
              {project.owner.image ? (
                <img src={project.owner.image} alt={project.owner.name} className="w-full h-full object-cover" />
              ) : (
                project.owner.name.charAt(0)
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-gray-400 text-sm line-clamp-2 mb-4">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.requiredSkills.slice(0, 4).map((skill) => (
            <Badge key={skill.name} variant="outline" className="text-xs">
              {skill.name}
              {skill.weight === 5 && <span className="ml-1 text-neonMagenta">*</span>}
            </Badge>
          ))}
          {project.requiredSkills.length > 4 && (
            <Badge variant="outline" className="text-xs text-gray-500">
              +{project.requiredSkills.length - 4} more
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            {formatRelativeTime(project.createdAt)}
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} />
            {project._count.applicants} Applicants
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0 border-t border-[#222] mt-4 flex justify-between items-center">
        <div className="py-4">
          <span className="text-xs text-gray-500">Posted by {project.owner.name}</span>
        </div>
        <Link href={`/app/projects/${project.id}`}>
          <Button variant="ghost" className="text-neonGreen hover:text-neonGreen hover:bg-neonGreen/10">
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
