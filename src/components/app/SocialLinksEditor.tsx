"use client"
import * as React from "react"
import { Input } from "@/components/ui/Input"
import { Eye, EyeOff, Github, Linkedin, Twitter, Link as LinkIcon, Edit2 } from "lucide-react"
import { SOCIAL_PLATFORM_META } from "@/lib/constants"

interface SocialLink {
  platform: string;
  url: string;
  isVisible: boolean;
}

interface SocialLinksEditorProps {
  links: SocialLink[];
  onChange: (links: SocialLink[]) => void;
}

export function SocialLinksEditor({ links, onChange }: SocialLinksEditorProps) {
  
  const getIcon = (platform: string) => {
    switch (platform) {
      case "GITHUB": return <Github size={18} />;
      case "LINKEDIN": return <Linkedin size={18} />;
      case "TWITTER": return <Twitter size={18} />;
      case "PORTFOLIO": return <Edit2 size={18} />;
      default: return <LinkIcon size={18} />;
    }
  }

  const handleUrlChange = (platform: string, url: string) => {
    const existing = links.find(l => l.platform === platform)
    if (existing) {
      onChange(links.map(l => l.platform === platform ? { ...l, url } : l))
    } else {
      onChange([...links, { platform, url, isVisible: true }])
    }
  }

  const handleVisibilityToggle = (platform: string) => {
    onChange(links.map(l => l.platform === platform ? { ...l, isVisible: !l.isVisible } : l))
  }

  return (
    <div className="space-y-4">
      {SOCIAL_PLATFORM_META.map((meta) => {
        const link = links.find(l => l.platform === meta.id) || { url: "", isVisible: true };
        
        return (
          <div key={meta.id} className="flex gap-3 items-center bg-[#111] p-2 rounded-md border border-[#222]">
            <div className="w-10 flex justify-center text-gray-400">
              {getIcon(meta.id)}
            </div>
            <div className="flex-1">
              <Input
                placeholder={`https://${meta.name.toLowerCase()}.com/username`}
                value={link.url}
                onChange={(e) => handleUrlChange(meta.id, e.target.value)}
                className="bg-transparent border-none focus-visible:ring-0 px-0 shadow-none text-sm"
              />
            </div>
            <div className="px-2">
              <button
                type="button"
                onClick={() => link.url && handleVisibilityToggle(meta.id)}
                disabled={!link.url}
                className={`p-1.5 rounded-md transition-colors ${
                  !link.url 
                    ? "text-gray-600 cursor-not-allowed" 
                    : link.isVisible 
                      ? "text-neonGreen hover:bg-neonGreen/10" 
                      : "text-gray-400 hover:bg-white/10"
                }`}
              >
                {link.isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
