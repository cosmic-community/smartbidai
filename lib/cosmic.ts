import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export async function getRFPProjects() {
  try {
    const response = await cosmic.objects
      .find({ type: 'rfp-projects' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'status' in error && (error as any).status === 404) {
      return []
    }
    throw new Error('Failed to fetch RFP projects')
  }
}

export async function getAIAgents() {
  try {
    const response = await cosmic.objects
      .find({ type: 'ai-agents' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'status' in error && (error as any).status === 404) {
      return []
    }
    throw new Error('Failed to fetch AI agents')
  }
}

export async function getIntelligenceInsights() {
  try {
    const response = await cosmic.objects
      .find({ type: 'intelligence-insights' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'status' in error && (error as any).status === 404) {
      return []
    }
    throw new Error('Failed to fetch intelligence insights')
  }
}