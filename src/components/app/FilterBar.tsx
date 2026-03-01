"use client"
import * as React from "react"
import { Filter, X } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Dropdown } from "@/components/ui/Dropdown"
import { DEPARTMENTS, SEMESTERS } from "@/lib/constants"
import { motion, AnimatePresence } from "framer-motion"

interface FilterState {
  department: string;
  semester: string;
  skill: string;
  status: string;
}

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  availableSkills?: string[];
}

export function FilterBar({ filters, onChange, availableSkills = [] }: FilterBarProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [isDesktop, setIsDesktop] = React.useState(false)

  React.useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768)
    checkDesktop()
    window.addEventListener("resize", checkDesktop)
    return () => window.removeEventListener("resize", checkDesktop)
  }, [])

  const updateFilter = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onChange({ department: "", semester: "", skill: "", status: "" })
  }

  const hasActiveFilters = Object.values(filters).some(v => v !== "")

  return (
    <div className="bg-[#111] border border-[#222] rounded-lg p-2 md:p-4 mb-6">
      <div className="flex items-center justify-between md:hidden">
        <span className="text-sm font-semibold text-white flex items-center gap-2">
          <Filter size={16} /> Filters
        </span>
        <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "Hide" : "Show"}
        </Button>
      </div>

      {/* Desktop: always visible, no animation */}
      {isDesktop && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-4 md:pt-0">
          <Dropdown
            value={filters.department}
            onChange={(v) => updateFilter("department", v)}
            options={[{ label: "All Departments", value: "" }, ...DEPARTMENTS.map(d => ({ label: d.replace("_", " "), value: d }))]}
            placeholder="Department"
          />
          <Dropdown
            value={filters.semester}
            onChange={(v) => updateFilter("semester", v)}
            options={[{ label: "All Semesters", value: "" }, ...SEMESTERS.map(s => ({ label: s.replace("_", " "), value: s }))]}
            placeholder="Semester"
          />
          <Dropdown
            value={filters.skill}
            onChange={(v) => updateFilter("skill", v)}
            options={[{ label: "All Skills", value: "" }, ...availableSkills.map(s => ({ label: s, value: s }))]}
            placeholder="Skill"
          />
          <Dropdown
            value={filters.status}
            onChange={(v) => updateFilter("status", v)}
            options={[
              { label: "All Status", value: "" },
              { label: "Open", value: "OPEN" },
              { label: "In Progress", value: "IN_PROGRESS" },
              { label: "Completed", value: "COMPLETED" }
            ]}
            placeholder="Status"
          />
          <div className="flex items-end">
            {hasActiveFilters && (
              <Button variant="ghost" onClick={clearFilters} className="text-red-400 hover:text-red-300 w-full flex gap-2">
                <X size={16} /> Clear All
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Mobile: animated open/close */}
      {!isDesktop && (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="filter-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 gap-4 pt-4">
                <Dropdown
                  value={filters.department}
                  onChange={(v) => updateFilter("department", v)}
                  options={[{ label: "All Departments", value: "" }, ...DEPARTMENTS.map(d => ({ label: d.replace("_", " "), value: d }))]}
                  placeholder="Department"
                />
                <Dropdown
                  value={filters.semester}
                  onChange={(v) => updateFilter("semester", v)}
                  options={[{ label: "All Semesters", value: "" }, ...SEMESTERS.map(s => ({ label: s.replace("_", " "), value: s }))]}
                  placeholder="Semester"
                />
                <Dropdown
                  value={filters.skill}
                  onChange={(v) => updateFilter("skill", v)}
                  options={[{ label: "All Skills", value: "" }, ...availableSkills.map(s => ({ label: s, value: s }))]}
                  placeholder="Skill"
                />
                <Dropdown
                  value={filters.status}
                  onChange={(v) => updateFilter("status", v)}
                  options={[
                    { label: "All Status", value: "" },
                    { label: "Open", value: "OPEN" },
                    { label: "In Progress", value: "IN_PROGRESS" },
                    { label: "Completed", value: "COMPLETED" }
                  ]}
                  placeholder="Status"
                />
                <div className="flex items-end">
                  {hasActiveFilters && (
                    <Button variant="ghost" onClick={clearFilters} className="text-red-400 hover:text-red-300 w-full flex gap-2">
                      <X size={16} /> Clear All
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  )
}
