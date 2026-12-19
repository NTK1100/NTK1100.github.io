export const SITE = {
  name: 'Nguyen Trung Kien',
  handle: 'NTK1100',
  role: 'SOC Analyst & Security Automation / Detection Engineer',
  location: 'Ho Chi Minh City, Vietnam',
  url: 'https://ntk1100.github.io',
  title: 'Nguyen Trung Kien (NTK1100) — Security Operations, Detection & Automation',
  description:
    'Engineering portfolio and technical writing by Nguyen Trung Kien (NTK1100): SOC operations, detection engineering, AI-augmented SOAR, phishing detection research, and security automation.',
  ogImage: '/og-default.png',
  contact: {
    github: 'https://github.com/NTK1100',
    linkedin: 'https://www.linkedin.com/in/ntk1100',
    email: 'trungkienabc2004@gmail.com',
  },
} as const;

export const WRITING_TAGS = ['SOC/SOAR', 'Detection', 'DFIR/CTF', 'Automation'] as const;
export type WritingTag = (typeof WRITING_TAGS)[number];

export interface FeaturedProject {
  title: string;
  period: string;
  tags: WritingTag[];
  summary: string;
  href: string;
  external?: boolean;
  linkLabel?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: 'AI-Augmented SOAR',
    period: '2026',
    tags: ['SOC/SOAR', 'Automation'],
    summary:
      'LLM-assisted alert triage and enrichment architecture layered onto SOAR playbooks—automating context correlation and structured case handoffs while enforcing deterministic guardrails and analyst-in-the-loop approval for containment.',
    href: '/archive/ai-augmented-soar/',
    linkLabel: 'Architecture note',
  },
  {
    title: 'UEP-IQ Phishing Detection',
    period: 'ICCIES 2026',
    tags: ['Detection'],
    summary:
      'Research accepted for ICCIES 2026 evaluating unified multi-signal phishing detection across URL, structural, and visual cues to improve precision against evasive and lookalike credential-harvesting infrastructure.',
    href: '/archive/uep-iq-phishing-detection-iccies-2026/',
    linkLabel: 'Research overview',
  },
  {
    title: 'SOC Automation Pipelines',
    period: '2025–2026',
    tags: ['Automation', 'SOC/SOAR'],
    summary:
      'Event-driven alert enrichment, IOC normalization, and case-routing pipelines designed to remove repetitive Tier-1 manual lookups and keep alert telemetry consistent across SIEM, threat intel feeds, and ticketing.',
    href: '/archive/soc-automation-pipelines/',
    linkLabel: 'Engineering note',
  },
  {
    title: 'BGP Protocol Security: Route Hijacking Analysis & Simulation',
    period: '2025',
    tags: ['Detection'],
    summary:
      'Protocol-level investigation and lab simulation of BGP prefix hijacking mechanics, anomalous route propagation detection, and practical defensive controls including RPKI/ROA and route filtering.',
    href: 'https://ntk1100.notion.site/An-to-n-trong-giao-th-c-BGP-Ph-n-t-ch-v-m-ph-ng-Route-Hijacking-2af735d66e7180c6bd07dc29be5eb7f8?source=copy_link',
    external: true,
    linkLabel: 'Notion report',
  },
];
