"use client"

import { cn } from "@/lib/utils"
import { Sparkles, Monitor, Hexagon } from "lucide-react"

type VariantType = "galaxy" | "command" | "cyber"

interface VariantSelectorProps {
  activeVariant: VariantType
  onVariantChange: (variant: VariantType) => void
}

const variants = [
  {
    id: "galaxy" as VariantType,
    name: "Infrastructure Galaxy",
    description: "Cinematic 3D node galaxy",
    icon: Sparkles,
  },
  {
    id: "command" as VariantType,
    name: "Command Center",
    description: "DevOps dashboard aesthetic",
    icon: Monitor,
  },
  {
    id: "cyber" as VariantType,
    name: "Cybernetic Minimal",
    description: "Premium high-contrast",
    icon: Hexagon,
  },
]

export function VariantSelector({ activeVariant, onVariantChange }: VariantSelectorProps) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <div className="glass border border-border rounded-full p-1 flex gap-1">
        {variants.map((variant) => {
          const Icon = variant.icon
          const isActive = activeVariant === variant.id
          
          return (
            <button
              key={variant.id}
              onClick={() => onVariantChange(variant.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300",
                "text-sm font-medium",
                isActive
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{variant.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
