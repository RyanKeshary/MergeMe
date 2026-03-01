"use client"
import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Dropdown } from "@/components/ui/Dropdown"
import { SkillSelector } from "./SkillSelector"
import { SocialLinksEditor } from "./SocialLinksEditor"
import { DEPARTMENTS, SEMESTERS } from "@/lib/constants"
import { useToast } from "@/components/ui/ToastContext"
import { useRouter } from "next/navigation"

const STEPS = ["Basic Info", "Academics", "Skills", "Social Links", "Privacy"]

export function ProfileForm({ initialData = {} }: { initialData?: any }) {
  const [step, setStep] = React.useState(0)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const [formData, setFormData] = React.useState({
    bio: initialData.bio || "",
    department: initialData.department || "",
    semester: initialData.semester || "",
    skills: initialData.skills || [],
    socialLinks: initialData.socialLinks || [],
    privacyLevel: initialData.privacyLevel || "PUBLIC",
  })

  const handleNext = () => setStep((s) => Math.min(s + 1, STEPS.length - 1))
  const handlePrev = () => setStep((s) => Math.max(s - 1, 0))

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)
      const res = await fetch("/api/users/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      
      if (!res.ok) throw new Error("Failed to save profile")
      
      toast("Profile saved successfully!", "success")
      router.push("/app")
      router.refresh()
    } catch (err: any) {
      toast(err.message || "Error saving profile", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-[#111] border border-[#222] rounded-xl p-6 md:p-8 max-w-2xl mx-auto w-full">
      {/* Progress Header */}
      <div className="flex justify-between items-center mb-8 relative">
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[#222] -z-10 -translate-y-1/2" />
        <motion.div 
          className="absolute top-1/2 left-0 h-[2px] bg-neonGreen -z-10 -translate-y-1/2"
          initial={{ width: 0 }}
          animate={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
        {STEPS.map((s, i) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
              step >= i ? "bg-neonGreen text-black" : "bg-[#222] text-gray-500 border border-[#333]"
            }`}>
              {i + 1}
            </div>
            <span className={`text-xs hidden md:block ${step >= i ? "text-white" : "text-gray-500"}`}>{s}</span>
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {step === 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Tell us about yourself</h3>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Short Bio</label>
                  <textarea
                    rows={4}
                    className="w-full rounded-md border border-[#333] bg-[#000] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neonGreen text-white"
                    placeholder="I am a builder..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Academic Info</h3>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Department</label>
                  <Dropdown
                    value={formData.department}
                    onChange={(v) => setFormData({ ...formData, department: v })}
                    options={DEPARTMENTS.map(d => ({ label: d.replace("_", " "), value: d }))}
                    placeholder="Select Department"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Semester</label>
                  <Dropdown
                    value={formData.semester}
                    onChange={(v) => setFormData({ ...formData, semester: v })}
                    options={SEMESTERS.map(s => ({ label: s.replace("_", " "), value: s }))}
                    placeholder="Select Semester"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Your Arsenal</h3>
                <p className="text-sm text-gray-400 mb-4">Select your skills and self-assess your proficiency (1 = Beginner, 5 = Expert). This powers our matching engine.</p>
                <SkillSelector 
                  skills={formData.skills} 
                  onChange={(skills) => setFormData({ ...formData, skills })} 
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Where can people find you?</h3>
                <SocialLinksEditor
                  links={formData.socialLinks}
                  onChange={(socialLinks) => setFormData({ ...formData, socialLinks })}
                />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Privacy Level</h3>
                <div className="space-y-3">
                  {[
                    { val: "PUBLIC", title: "Public (Recommended)", desc: "Visible to anyone on the internet. Good for SEO." },
                    { val: "CAMPUS_ONLY", title: "Campus Only", desc: "Only authenticated students from your college can view your full profile." },
                    { val: "PRIVATE", title: "Private Mode", desc: "You are hidden from searches. You can still apply to projects." }
                  ].map((privacy) => (
                    <div
                      key={privacy.val}
                      onClick={() => setFormData({ ...formData, privacyLevel: privacy.val })}
                      className={`p-4 rounded-md border cursor-pointer transition-colors ${
                        formData.privacyLevel === privacy.val 
                          ? "border-neonGreen bg-neonGreen/5" 
                          : "border-[#333] hover:border-gray-500"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-4 h-4 rounded-full border ${formData.privacyLevel === privacy.val ? "border-neonGreen border-4" : "border-gray-500"}`} />
                        <span className="font-semibold text-white">{privacy.title}</span>
                      </div>
                      <p className="text-sm text-gray-500 ml-6">{privacy.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Nav */}
      <div className="mt-8 flex justify-between pt-4 border-t border-[#222]">
        <Button variant="outline" onClick={handlePrev} disabled={step === 0}>
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button onClick={handleNext}>Next Step</Button>
        ) : (
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Complete Profile"}
          </Button>
        )}
      </div>
    </div>
  )
}
