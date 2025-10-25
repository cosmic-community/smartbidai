'use client'

import { AIAgent } from '@/types'
import { Brain, Activity } from 'lucide-react'

interface AgentCollaborationProps {
  agents: AIAgent[]
}

export default function AgentCollaboration({ agents }: AgentCollaborationProps) {
  if (!agents || agents.length === 0) {
    return (
      <div className="glass-panel p-8 text-center">
        <Brain className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
        <p className="text-muted-foreground">No AI agents available</p>
      </div>
    )
  }

  return (
    <div className="glass-panel p-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {agents.map((agent) => {
          const isActive = agent.metadata?.status?.key === 'active'
          const isProcessing = agent.metadata?.status?.key === 'processing'
          const colorScheme = agent.metadata?.color_scheme || '#3b82f6'

          return (
            <div
              key={agent.id}
              className="relative group cursor-pointer"
            >
              {/* Agent Orb */}
              <div className="relative mx-auto w-32 h-32 mb-4">
                {/* Glow Effect */}
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-50 animate-pulse-slow"
                  style={{ backgroundColor: colorScheme }}
                />
                
                {/* Agent Avatar */}
                <div
                  className="relative w-full h-full rounded-full border-2 overflow-hidden"
                  style={{ borderColor: colorScheme }}
                >
                  {agent.metadata?.avatar?.imgix_url ? (
                    <img
                      src={`${agent.metadata.avatar.imgix_url}?w=256&h=256&fit=crop&auto=format,compress`}
                      alt={agent.metadata?.agent_name || agent.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: `${colorScheme}20` }}
                    >
                      <Brain className="w-12 h-12" style={{ color: colorScheme }} />
                    </div>
                  )}
                </div>

                {/* Status Indicator */}
                {(isActive || isProcessing) && (
                  <div className="absolute -bottom-2 -right-2 flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border">
                    <Activity className="w-3 h-3 text-green-500 animate-pulse" />
                    <span className="text-xs font-medium">
                      {isProcessing ? 'Processing' : 'Active'}
                    </span>
                  </div>
                )}
              </div>

              {/* Agent Info */}
              <div className="text-center">
                <h3 className="font-bold mb-1" style={{ color: colorScheme }}>
                  {agent.metadata?.agent_name || agent.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {agent.metadata?.role}
                </p>
                <p className="text-xs text-muted-foreground">
                  {agent.metadata?.specialty}
                </p>
              </div>

              {/* Hover Card */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 p-4 glass-panel opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-300 z-20">
                <p className="text-sm text-muted-foreground mb-3">
                  {agent.metadata?.description}
                </p>
                {agent.metadata?.capabilities && agent.metadata.capabilities.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {agent.metadata.capabilities.map((capability, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs rounded-full bg-muted text-muted-foreground"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Neural Connection Lines (decorative) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        style={{ mixBlendMode: 'screen' }}
      >
        <line
          x1="25%"
          y1="50%"
          x2="75%"
          y2="50%"
          stroke="url(#gradient)"
          strokeWidth="1"
          className="neural-path"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}