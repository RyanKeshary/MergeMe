"use client"
import * as React from "react"
import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { SKILL_CATEGORIES } from "@/lib/constants"

interface SkillSelectorProps {
  skills: { name: string; level: number; category?: string }[]
  onChange: (skills: { name: string; level: number; category?: string }[]) => void
}

export function SkillSelector({ skills, onChange }: SkillSelectorProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>(Object.keys(SKILL_CATEGORIES)[0])
  
  const handleAddSkill = (skillName: string) => {
    if (!skills.find(s => s.name === skillName)) {
      onChange([...skills, { name: skillName, level: 1, category: selectedCategory }])
    }
  }

  const handleRemoveSkill = (skillName: string) => {
    onChange(skills.filter(s => s.name !== skillName))
  }

  const handleLevelChange = (skillName: string, level: number) => {
    onChange(skills.map(s => s.name === skillName ? { ...s, level } : s))
  }

  return (
    <div className="space-y-4">
      {/* Category selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.keys(SKILL_CATEGORIES).map(category => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              selectedCategory === category 
                ? "border-neonGreen bg-neonGreen/10 text-neonGreen" 
                : "border-[#333] text-gray-400 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Available skills */}
      <div className="flex flex-wrap gap-2 p-4 border border-[#222] rounded-md bg-[#111]">
        {(SKILL_CATEGORIES as any)[selectedCategory].map((skillName: string) => {
          const isSelected = skills.some(s => s.name === skillName)
          return (
            <button
              key={skillName}
              type="button"
              disabled={isSelected}
              onClick={() => handleAddSkill(skillName)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm border ${
                isSelected 
                  ? "border-[#333] text-gray-600 bg-[#000] cursor-not-allowed" 
                  : "border-[#333] text-gray-300 hover:border-neonGreen hover:text-neonGreen"
              }`}
            >
              <Plus size={14} className={isSelected ? "opacity-0" : ""} />
              {skillName}
            </button>
          )
        })}
      </div>

      {/* Selected skills with levels */}
      {skills.length > 0 && (
        <div className="space-y-3 mt-6">
          <h4 className="text-sm font-semibold text-white">Your Skills (1-5)</h4>
          {skills.map((skill) => (
            <div key={skill.name} className="flex items-center gap-4 bg-[#111] p-3 rounded-md border border-[#222]">
              <div className="flex-1">
                <span className="text-sm font-medium text-white">{skill.name}</span>
                <span className="text-xs text-gray-500 ml-2">{skill.category}</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => handleLevelChange(skill.name, level)}
                    className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold transition-all ${
                      skill.level >= level 
                        ? "bg-neonGreen text-black shadow-[0_0_5px_rgba(0,255,65,0.4)]" 
                        : "bg-[#222] text-gray-500 hover:bg-[#333]"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleRemoveSkill(skill.name)}
                className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-md transition-colors ml-2"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
