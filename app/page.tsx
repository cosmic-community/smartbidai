import { getRFPProjects, getAIAgents, getIntelligenceInsights } from '@/lib/cosmic'
import { RFPProject, AIAgent, IntelligenceInsight } from '@/types'
import Header from '@/components/Header'
import AgentCollaboration from '@/components/AgentCollaboration'
import ProjectTimeline from '@/components/ProjectTimeline'
import InsightsGrid from '@/components/InsightsGrid'
import StatsOverview from '@/components/StatsOverview'
import NeuralBackground from '@/components/NeuralBackground'

export default async function HomePage() {
  const [projects, agents, insights] = await Promise.all([
    getRFPProjects(),
    getAIAgents(),
    getIntelligenceInsights(),
  ])

  const rfpProjects = projects as RFPProject[]
  const aiAgents = agents as AIAgent[]
  const intelligenceInsights = insights as IntelligenceInsight[]

  // Calculate dashboard statistics
  const activeProjects = rfpProjects.filter(p => 
    p.metadata?.project_status?.key !== 'submitted'
  ).length

  const avgConfidence = rfpProjects.length > 0
    ? Math.round(
        rfpProjects.reduce((sum, p) => sum + (p.metadata?.confidence_score || 0), 0) / 
        rfpProjects.length
      )
    : 0

  const totalInsights = intelligenceInsights.length

  const activeAgents = aiAgents.filter(a => 
    a.metadata?.status?.key === 'active' || 
    a.metadata?.status?.key === 'processing'
  ).length

  return (
    <div className="min-h-screen relative overflow-hidden">
      <NeuralBackground />
      
      <div className="relative z-10">
        <Header />
        
        <main className="container mx-auto px-4 py-8 space-y-8">
          {/* Stats Overview */}
          <StatsOverview
            activeProjects={activeProjects}
            avgConfidence={avgConfidence}
            totalInsights={totalInsights}
            activeAgents={activeAgents}
          />

          {/* Agent Collaboration */}
          <section>
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Agent Collaboration Network
            </h2>
            <AgentCollaboration agents={aiAgents} />
          </section>

          {/* Project Timeline */}
          <section>
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Active RFP Projects
            </h2>
            <ProjectTimeline projects={rfpProjects} />
          </section>

          {/* Intelligence Insights */}
          <section>
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Intelligence Insights
            </h2>
            <InsightsGrid insights={intelligenceInsights} />
          </section>
        </main>
      </div>
    </div>
  )
}