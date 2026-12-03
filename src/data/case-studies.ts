export type CaseStudyCategory = 'Meta Ads' | 'Creative Strategy' | 'Lead Gen' | 'AI Creative'

export type CaseStudyMetric = {
  value: string
  label: string
}

export type CaseStudy = {
  slug: string
  title: string
  category: CaseStudyCategory
  eyebrow: string
  summary: string
  role: string
  headlineResult: string
  metrics: CaseStudyMetric[]
  challenge: string
  approach: string[]
  outcome: string[]
  learnings: string[]
  proofUrl?: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'au-mattress',
    title: 'Australian DTC Mattress',
    category: 'Meta Ads',
    eyebrow: 'DTC Ecommerce',
    summary: 'Performance-led Meta Ads management and creative testing focused on profitable purchases and identifying scalable winners.',
    role: 'Meta Ads + Creative Strategy',
    headlineResult: '8.74x Peak ROAS',
    metrics: [
      { value: '$15.7K+', label: 'Monthly spend managed' },
      { value: '3.10x', label: 'Average ROAS' },
      { value: '8.74x', label: 'Peak ROAS' },
      { value: '41', label: 'Purchases' },
    ],
    challenge: 'Keep acquisition profitable while learning which creative angles and ads could carry more spend.',
    approach: [
      'Reviewed campaign and creative performance together instead of treating media buying and creative as separate systems.',
      'Used performance signals to identify stronger angles, diagnose weak ads, and decide what deserved the next iteration.',
      'Protected spend by prioritizing evidence-backed tests rather than adding volume for the sake of volume.',
    ],
    outcome: [
      'Reached a 3.10x average ROAS across the measured period.',
      'Individual creative/campaign performance peaked at 8.74x ROAS.',
      'Managed more than $15.7K in monthly spend while maintaining a performance-first testing process.',
    ],
    learnings: [
      'The next creative decision should come from both the ad itself and the numbers behind it.',
      'Winning angles deserve structured variations before completely new concepts replace them.',
    ],
    proofUrl: 'https://drive.google.com/file/d/1TSnzd5UPbQb1UPe4-fhMnJLax6hBlVoo/view',
  },
  {
    slug: 'fnb-growth',
    title: 'F&B Performance Campaign',
    category: 'Creative Strategy',
    eyebrow: 'Food & Beverage',
    summary: 'Offer, creative, and Meta campaign execution built around measurable revenue instead of vanity engagement.',
    role: 'Strategy + Meta Ads + Creative Testing',
    headlineResult: '15.9x ROAS',
    metrics: [
      { value: '$877', label: 'Ad spend' },
      { value: '$13,930', label: 'Revenue' },
      { value: '15.9x', label: 'ROAS' },
    ],
    challenge: 'Turn a limited paid-media budget into revenue while finding an offer and creative direction strong enough to convert.',
    approach: [
      'Aligned offer, messaging, creative testing, and campaign setup around purchase intent.',
      'Monitored performance continuously and used the strongest signals to guide optimization.',
      'Kept the campaign focused on business outcome: revenue generated from paid spend.',
    ],
    outcome: [
      'Generated $13,930 in revenue from $877 in ad spend.',
      'Reached 15.9x ROAS for the measured campaign.',
    ],
    learnings: [
      'Strong economics can come from alignment between offer, creative, and targeting rather than complexity.',
      'A smaller budget still needs disciplined testing because every wasted test consumes a larger share of learning.',
    ],
  },
  {
    slug: 'automotive-leadgen',
    title: 'Automotive Lead Generation',
    category: 'Lead Gen',
    eyebrow: 'Automotive',
    summary: 'Conversation-led lead generation designed to move real buyers from ad click to sales conversations and closed vehicles.',
    role: 'Meta Lead Generation + Performance Strategy',
    headlineResult: '35 Vehicles Sold',
    metrics: [
      { value: '1,371', label: 'Buyer conversations' },
      { value: '35', label: 'Vehicles sold' },
      { value: '60 days', label: 'Measured period' },
    ],
    challenge: 'Generate buyer conversations that sales staff could actually convert, not just cheap low-intent leads.',
    approach: [
      'Optimized around buyer conversation quality and downstream sales activity.',
      'Used ad messaging to attract shoppers with clearer purchase intent.',
      'Connected top-of-funnel volume with sales outcomes instead of reporting leads in isolation.',
    ],
    outcome: [
      'Generated 1,371 buyer conversations.',
      'Contributed to 35 vehicles sold across a 60-day period.',
    ],
    learnings: [
      'Lead quality matters more than raw lead count when the real KPI happens offline.',
      'Creative and sales follow-up have to support the same buyer intent.',
    ],
  },
  {
    slug: 'fashion-jewelry',
    title: 'Fashion & Jewelry Ecommerce',
    category: 'Meta Ads',
    eyebrow: 'Fashion / Jewelry',
    summary: 'Creative and campaign testing for a visual ecommerce category where aesthetic quality still had to earn performance.',
    role: 'Meta Ads + Messaging + Creative Testing',
    headlineResult: '6.34x Peak ROAS',
    metrics: [
      { value: '6.34x', label: 'Peak ROAS' },
      { value: '~₱1.05', label: 'CPC' },
    ],
    challenge: 'Balance product aesthetics with direct-response clarity and efficient traffic acquisition.',
    approach: [
      'Tested messaging and creative directions while keeping the product presentation visually aligned with the category.',
      'Used campaign performance to identify which creative directions deserved more budget and iteration.',
    ],
    outcome: [
      'Reached a peak 6.34x ROAS.',
      'Achieved traffic at roughly ₱1.05 CPC during the measured period.',
    ],
    learnings: [
      'Aesthetic categories still need a clear reason to click and buy.',
      'Performance creative can look premium without becoming vague.',
    ],
  },
  {
    slug: 'ai-performance-creative',
    title: 'AI Performance Creative System',
    category: 'AI Creative',
    eyebrow: 'Creative Production',
    summary: 'A repeatable workflow for turning references and product truths into hooks, scripts, AI scenes, edits, and testable variations.',
    role: 'Creative Strategy + AI Production',
    headlineResult: 'Research → Test → Iterate',
    metrics: [
      { value: '3+', label: 'Hook routes per concept' },
      { value: '1 system', label: 'Strategy through iteration' },
    ],
    challenge: 'Use AI to increase creative testing speed without producing generic, inaccurate, or obviously synthetic ads.',
    approach: [
      'Break references down into angle, awareness level, hook, mechanism, proof, payoff, and CTA.',
      'Create controlled hook or scene variations while preserving the strongest underlying mechanism.',
      'Use Veo/Flow, Kling, Higgsfield, HeyGen, ElevenLabs, CapCut, and Premiere where each tool adds practical value.',
      'Review output against product accuracy, continuity, pacing, and direct-response structure before calling it finished.',
    ],
    outcome: [
      'Built repeatable workflows for AI UGC, product scenes, direct-response ads, and visual variations.',
      'Created a clearer bridge between creative strategy and AI execution instead of treating prompting as the strategy.',
    ],
    learnings: [
      'Preserve the winning mechanism, not the exact execution.',
      'AI is most useful when it expands testable creative options while product truth and performance data stay in control.',
    ],
    proofUrl: 'https://drive.google.com/drive/folders/15b51BcA8ujnWluT0reg3qd0TXMjtwFdd?usp=sharing',
  },
]
