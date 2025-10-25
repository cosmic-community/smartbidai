'use client'

import { RFPProject } from '@/types'
import { FileText, Calendar, TrendingUp, Users } from 'lucide-react'

interface ProjectTimelineProps {
  projects: RFPProject[]
}

const statusColors = {
  ingestion: { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-blue-500/30' },
  analysis: { bg: 'bg-cyan-500/10', text: 'text-cyan-500', border: 'border-cyan-500/30' },
  drafting: { bg: 'bg-purple-500/10', text: 'text-purple-500', border: 'border-purple-500/30' },
  optimization: { bg: 'bg-violet-500/10', text: 'text-violet-500', border: 'border-violet-500/30' },
  review: { bg: 'bg-yellow-500/10', text: 'text-yellow-500', border: 'border-yellow-500/30' },
  submitted: { bg: 'bg-green-500/10', text: 'text-green-500', border: 'border-green-500/30' },
}

export default function ProjectTimeline({ projects }: ProjectTimelineProps) {
  if (!projects || projects.length === 0) {
    return (
      <div className="glass-panel p-8 text-center">
        <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
        <p className="text-muted-foreground">No RFP projects available</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {projects.map((project) => {
        const statusKey = project.metadata?.project_status?.key || 'ingestion'
        const colors = statusColors[statusKey as keyof typeof statusColors] || statusColors.ingestion
        const assignedAgents = project.metadata?.assigned_agents || []

        return (
          <div
            key={project.id}
            className="glass-panel p-6 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Project Info */}
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">
                      {project.metadata?.project_title || project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.metadata?.client_name}
                    </p>
                  </div>
                  
                  {/* Status Badge */}
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${colors.bg} ${colors.text} ${colors.border}`}
                  >
                    {project.metadata?.project_status?.value || 'Ingestion'}
                  </div>
                </div>

                {/* Project Metrics */}
                <div className="flex flex-wrap gap-4 text-sm">
                  {project.metadata?.deadline && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Due {new Date(project.metadata.deadline).toLocaleDateString()}</span>
                    </div>
                  )}
                  
                  {project.metadata?.confidence_score !== undefined && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <TrendingUp className="w-4 h-4" />
                      <span>Confidence: {project.metadata.confidence_score}%</span>
                    </div>
                  )}
                </div>

                {/* AI Metrics */}
                <div className="flex gap-6 text-xs">
                  {project.metadata?.ai_contribution !== undefined && (
                    <div>
                      <span className="text-muted-foreground">AI Contribution:</span>
                      <span className="ml-2 font-medium text-primary">{project.metadata.ai_contribution}%</span>
                    </div>
                  )}
                  
                  {project.metadata?.reused_intelligence !== undefined && (
                    <div>
                      <span className="text-muted-foreground">Reused Intelligence:</span>
                      <span className="ml-2 font-medium text-secondary">{project.metadata.reused_intelligence}%</span>
                    </div>
                  )}
                </div>

                {/* Assigned Agents */}
                {assignedAgents.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <div className="flex gap-2">
                      {assignedAgents.slice(0, 4).map((agent) => (
                        <div
                          key={agent.id}
                          className="w-8 h-8 rounded-full border-2 border-card overflow-hidden"
                          style={{ borderColor: agent.metadata?.color_scheme || '#3b82f6' }}
                          title={agent.metadata?.agent_name || agent.title}
                        >
                          {agent.metadata?.avatar?.imgix_url ? (
                            <img
                              src={`${agent.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                              alt={agent.metadata?.agent_name || agent.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div
                              className="w-full h-full flex items-center justify-center text-xs font-bold"
                              style={{ backgroundColor: `${agent.metadata?.color_scheme || '#3b82f6'}20` }}
                            >
                              {(agent.metadata?.agent_name || agent.title).charAt(0)}
                            </div>
                          )}
                        </div>
                      ))}
                      {assignedAgents.length > 4 && (
                        <div className="w-8 h-8 rounded-full border-2 border-card flex items-center justify-center text-xs font-medium bg-muted">
                          +{assignedAgents.length - 4}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Featured Image */}
              {project.metadata?.featured_image?.imgix_url && (
                <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden border border-border">
                  <img
                    src={`${project.metadata.featured_image.imgix_url}?w=384&h=256&fit=crop&auto=format,compress`}
                    alt={project.metadata?.project_title || project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}