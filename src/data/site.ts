export const SITE = {
  handle: 'NTK1100',
  author: 'Nguyen Trung Kien',
  url: 'https://ntk1100.github.io',
  title: 'NTK1100',
  description:
    'Personal digital home and technical notes of NTK1100 — Information Security student and SOC practitioner in Ho Chi Minh City working on security automation, detection, and systems fundamentals.',
  ogImage: '/og-default.png',
} as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/NTK1100',
  linkedin: 'https://www.linkedin.com/in/ntk1100',
  email: 'trungkienabc2004@gmail.com',
} as const;

export const NOW_ITEMS: string[] = [
  'Iterating on an AI-augmented SOAR homelab (pfSense HA, Wazuh, TheHive, MISP, n8n, and local LLM triage helpers).',
  'Building Python automation scripts for alert normalization, IOC enrichment caching, and ticket deduplication.',
  'Completing final-year Information Security coursework at PTITHCM and organizing DFIR / reverse-engineering notes.',
  'Practicing Blue Team investigation labs on HTB Academy and reviewing network protocol edge cases.',
];

export interface TinkerProject {
  title: string;
  summary: string;
  tags: string[];
  href?: string;
}

export const PROJECTS: TinkerProject[] = [
  {
    title: 'AI-Augmented SOAR Homelab',
    summary:
      'Self-hosted detection and response lab wiring pfSense HA, Wazuh, TheHive, MISP, and n8n with a local LLM to automate alert enrichment and draft triage summaries while keeping containment actions human-approved.',
    tags: ['soar', 'wazuh', 'pfsense', 'n8n', 'local-llm'],
  },
  {
    title: 'SOC Automation Pipelines',
    summary:
      'Python scripts and webhook pipelines for normalizing heterogeneous alert schemas, caching threat-intel lookups against API quotas, deduplicating alert bursts, and routing structured cases.',
    tags: ['python', 'automation', 'siem', 'soc'],
  },
  {
    title: 'BGP Route Hijacking Analysis & Simulation',
    summary:
      'Protocol-level investigation and lab simulation of BGP prefix hijacking behavior, route propagation anomalies, and RPKI/ROA mitigation controls.',
    tags: ['bgp', 'network', 'detection'],
    href: '/notes/bgp-route-hijacking-analysis/',
  },
  {
    title: 'DFIR, CTF & Binary Triage Notes',
    summary:
      'Repeatable static and behavioral triage workflows, reverse-engineering study notes, and small parsing utilities written during CTF events and malware analysis practice.',
    tags: ['dfir', 'reversing', 'ctf'],
    href: '/notes/malware-analysis-notes/',
  },
];

export interface SetupEntry {
  label: string;
  detail: string;
}

export const SETUP_ITEMS: SetupEntry[] = [
  {
    label: 'Operating Systems',
    detail:
      'Dual environment with Windows and Fedora Linux — Windows for daily workflows and office tooling; Fedora for scripting, Linux administration, and isolated lab workloads.',
  },
  {
    label: 'Homelab & SOC Stack',
    detail:
      'pfSense HA, Wazuh, TheHive, MISP, n8n, and local LLM inference for testing alert enrichment, log pipelines, and detection rules end-to-end.',
  },
  {
    label: 'Tooling & Languages',
    detail:
      'Python, Bash, PowerShell, Git, VS Code, Wireshark, and standard static/behavioral binary inspection tools inside isolated analysis VMs.',
  },
  {
    label: 'Writing & Notes',
    detail:
      'Plain Markdown tracked in Git and deployed statically with Astro + GitHub Actions, paired with Notion for unstructured lab scratchpads.',
  },
];
