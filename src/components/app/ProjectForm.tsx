"use client"
import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useToast } from "@/components/ui/ToastContext"
import { Card, CardContent } from "@/components/ui/Card"
import { X } from "lucide-react"
import { SKILL_CATEGORIES } from "@/lib/constants"
import confetti from "canvas-confetti"

export function ProjectForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  
  const [formData, setFormData] = React.useState({
    title: "",
    description: "",
    requiredSkills: [] as { name: string; weight: number }[]
  })

  // Combine all skills from constants into a flat, deduplicated list
  const allSkills = Array.from(new Set(Object.values(SKILL_CATEGORIES).flat()))

  const handleAddSkill = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skill = e.target.value
    if (skill && !formData.requiredSkills.find(s => s.name === skill)) {
      setFormData(prev => ({
        ...prev,
        requiredSkills: [...prev.requiredSkills, { name: skill, weight: 3 }] // Default to 'Need'
      }))
    }
    e.target.value = "" // reset select
  }

  const handleUpdateWeight = (skillName: string, weight: number) => {
    setFormData(prev => ({
      ...prev,
      requiredSkills: prev.requiredSkills.map(s => s.name === skillName ? { ...s, weight } : s)
    }))
  }

  const handleRemoveSkill = (skillName: string) => {
    setFormData(prev => ({
      ...prev,
      requiredSkills: prev.requiredSkills.filter(s => s.name !== skillName)
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.description) {
      toast("Please fill in all required fields", "error")
      return
    }

    try {
      setIsSubmitting(true)
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) throw new Error("Failed to create project")

      const data = await res.json()
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00FF41', '#FF00FF']
      })
      
      toast("Project created successfully! Matching engine running...", "success")
      
      setTimeout(() => {
        router.push(`/app/projects/${data.id}`)
      }, 1500)
      
    } catch (err: unknown) {
      toast(err instanceof Error ? err.message : "Something went wrong", "error")
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="bg-[#111] border-[#222]">
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Project Title <span className="text-red-500">*</span></label>
            <Input 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="e.g. AI-powered Campus Navigation"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Description & Goals <span className="text-red-500">*</span></label>
            <textarea
              rows={5}
              required
              className="w-full rounded-md border border-[#333] bg-black px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neonGreen text-white"
              placeholder="Describe what you want to build, the problem it solves, and what you've done so far."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-[#111] border-[#222]">
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Required Skills</label>
            <p className="text-xs text-gray-500 mb-3">Add skills you&apos;re looking for in teammates. Use the slider to set importance (1 = Nice to have, 5 = Must have).</p>
            
            <div className="flex gap-2">
              <select 
                onChange={handleAddSkill}
                className="w-full h-10 rounded-md border border-[#333] bg-black px-3 text-sm focus:outline-none focus:ring-2 focus:ring-neonGreen text-white"
              >
                <option value="">-- Add a skill --</option>
                {allSkills.map(skill => (
                  <option key={skill} value={skill} disabled={formData.requiredSkills.some(s => s.name === skill)}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>

            {formData.requiredSkills.length > 0 && (
              <div className="mt-4 space-y-3">
                {formData.requiredSkills.map(skill => (
                  <div key={skill.name} className="flex flex-col md:flex-row md:items-center gap-3 bg-black border border-[#222] p-3 rounded-md">
                    <div className="w-48 font-medium">
                      {skill.name}
                      {skill.weight === 5 && <span className="text-neonMagenta ml-1">*</span>}
                    </div>
                    <div className="flex-1 flex items-center gap-3">
                      <span className="text-xs text-gray-500 whitespace-nowrap hidden md:block">Nice</span>
                      <input 
                        type="range" 
                        min="1" max="5" 
                        value={skill.weight}
                        onChange={(e) => handleUpdateWeight(skill.name, parseInt(e.target.value))}
                        className="w-full accent-neonGreen"
                      />
                      <span className="text-xs text-neonMagenta whitespace-nowrap hidden md:block">Must</span>
                    </div>
                    <div className="flex items-center justify-between w-full md:w-auto">
                      <span className="font-bold text-sm w-6 text-center">{skill.weight}</span>
                      <button type="button" onClick={() => handleRemoveSkill(skill.name)} className="text-red-500 p-1 hover:bg-red-500/10 rounded">
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Publish Project"}
        </Button>
      </div>
    </form>
  )
}
