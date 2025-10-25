// Base Cosmic object interface
export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at: string
  modified_at: string
  status?: string
  thumbnail?: string
}

// Type literals for select-dropdown values (matching content model exactly)
export type ProjectStatus = 'ingestion' | 'analysis' | 'drafting' | 'optimization' | 'review' | 'submitted'
export type AgentStatus = 'active' | 'processing' | 'idle'
export type InsightType = 'pricing' | 'compliance' | 'content' | 'strategy' | 'competitive'
export type ConfidenceLevel = 'high' | 'medium' | 'low'

// AI Agent interface
export interface AIAgent extends CosmicObject {
  type: 'ai-agents'
  metadata: {
    agent_name: string
    role: string
    specialty: string
    description?: string
    color_scheme?: string
    avatar?: {
      url: string
      imgix_url: string
    }
    status?: {
      key: AgentStatus
      value: string
    }
    capabilities?: string[]
  }
}

// RFP Project interface
export interface RFPProject extends CosmicObject {
  type: 'rfp-projects'
  metadata: {
    project_title: string
    client_name: string
    project_status?: {
      key: ProjectStatus
      value: string
    }
    deadline?: string
    confidence_score?: number
    ai_contribution?: number
    reused_intelligence?: number
    assigned_agents?: AIAgent[]
    project_brief?: string
    featured_image?: {
      url: string
      imgix_url: string
    }
  }
}

// Intelligence Insight interface
export interface IntelligenceInsight extends CosmicObject {
  type: 'intelligence-insights'
  metadata: {
    insight_title: string
    insight_type?: {
      key: InsightType
      value: string
    }
    description?: string
    confidence_level?: {
      key: ConfidenceLevel
      value: string
    }
    impact_score?: number
    related_project?: RFPProject
    generated_by?: AIAgent
    times_reused?: number
    visualization?: {
      url: string
      imgix_url: string
    }
  }
}

// API response types
export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit?: number
  skip?: number
}

// Helper function for status checking in error handling
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}