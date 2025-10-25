import { Brain } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50 animate-pulse-slow" />
          <Brain className="w-16 h-16 text-primary relative z-10 animate-pulse" />
        </div>
        <h2 className="text-xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Loading SmartBid.AI
        </h2>
        <p className="text-muted-foreground">Initializing AI agents...</p>
      </div>
    </div>
  )
}