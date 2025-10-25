'use client'

import { FileText, TrendingUp, Sparkles, Users } from 'lucide-react'

interface StatsOverviewProps {
  activeProjects: number
  avgConfidence: number
  totalInsights: number
  activeAgents: number
}

export default function StatsOverview({
  activeProjects,
  avgConfidence,
  totalInsights,
  activeAgents,
}: StatsOverviewProps) {
  const stats = [
    {
      label: 'Active Projects',
      value: activeProjects,
      icon: FileText,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Avg. Confidence',
      value: `${avgConfidence}%`,
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Intelligence Insights',
      value: totalInsights,
      icon: Sparkles,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      label: 'Active Agents',
      value: activeAgents,
      icon: Users,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="glass-panel p-6 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}