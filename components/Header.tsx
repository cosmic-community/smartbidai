'use client'

import { Sparkles, Brain, TrendingUp, FileText, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="glass-panel sticky top-0 z-50 border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-md opacity-50 animate-pulse-slow" />
              <Brain className="w-8 h-8 text-primary relative z-10" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                SmartBid.AI
              </h1>
              <p className="text-xs text-muted-foreground">Agentic RFP Intelligence</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink icon={<TrendingUp className="w-4 h-4" />} label="Dashboard" active />
            <NavLink icon={<FileText className="w-4 h-4" />} label="Bids" />
            <NavLink icon={<Brain className="w-4 h-4" />} label="Agents" />
            <NavLink icon={<Sparkles className="w-4 h-4" />} label="Insights" />
            <NavLink icon={<User className="w-4 h-4" />} label="Profile" />
          </nav>

          {/* Ask SmartBid Button */}
          <button className="px-4 py-2 bg-gradient-to-r from-primary to-secondary rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
            <Sparkles className="w-4 h-4 inline mr-2" />
            Ask SmartBid
          </button>
        </div>
      </div>
    </header>
  )
}

function NavLink({ 
  icon, 
  label, 
  active = false 
}: { 
  icon: React.ReactNode
  label: string
  active?: boolean 
}) {
  return (
    <button
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
        active
          ? 'text-primary bg-primary/10 shadow-sm shadow-primary/50'
          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}