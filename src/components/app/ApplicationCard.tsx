"use client"
import * as React from "react"
import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { formatRelativeTime } from "@/lib/utils"

export function ApplicationCard({ application, onAccept, onDecline }: { application: any, onAccept: (id: string) => void, onDecline: (id: string) => void }) {
  
  return (
    <Card className="bg-[#111] border-[#222]">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3 items-center">
            <div className="w-10 h-10 rounded-full bg-[#222] overflow-hidden border border-[#333]">
              {application.user.image ? (
                <img src={application.user.image} alt={application.user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-neonGreen font-bold">
                  {application.user.name.charAt(0)}
                </div>
              )}
            </div>
            <div>
              <h4 className="font-bold text-white">{application.user.name}</h4>
              <p className="text-xs text-gray-500">{application.user.department} • {application.user.semester}</p>
            </div>
          </div>
          <span className="text-xs text-gray-500">{formatRelativeTime(application.appliedAt)}</span>
        </div>
        
        {application.message && (
          <div className="mb-4 p-3 bg-[#0a0a0a] border border-[#222] rounded-md">
            <p className="text-sm text-gray-300 italic">"{application.message}"</p>
          </div>
        )}
        
        <div className="flex flex-wrap gap-2 mb-4">
          {application.user.skills.slice(0, 5).map((s: any) => (
            <Badge key={s.name} variant="outline" className="text-xs">
              {s.name}
            </Badge>
          ))}
        </div>
        
        {application.status === 'PENDING' ? (
          <div className="flex gap-2 mt-4 pt-4 border-t border-[#222]">
            <Button variant="outline" className="flex-1 text-red-400 hover:text-red-300 hover:border-red-400/50" onClick={() => onDecline(application.id)}>
              Decline
            </Button>
            <Button className="flex-1" onClick={() => onAccept(application.id)}>
              Accept
            </Button>
          </div>
        ) : (
          <div className="mt-4 pt-4 border-t border-[#222]">
            <Badge className={application.status === 'ACCEPTED' ? 'bg-neonGreen/20 text-neonGreen' : 'bg-red-500/20 text-red-500'}>
              {application.status}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
