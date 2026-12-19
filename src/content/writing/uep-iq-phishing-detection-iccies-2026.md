---
title: "UEP-IQ Phishing Detection — Research Overview (ICCIES 2026)"
date: 2026-04-20
venue: "ICCIES 2026"
summary: "Notes on combining URL, structural, and visual signals for resilient phishing detection with an emphasis on low false-positive triage in operational pipelines."
tags:
  - Detection
---

*Research presented at ICCIES 2026.*

Phishing infrastructure routinely defeats static blocklists and single-modality classifiers through short-lived domains, benign hosting abuse, client-side cloaking, and visually faithful brand imitation. Relying solely on lexical URL features creates blind spots when credentials are harvested on compromised legitimate domains, while purely visual approaches can be expensive to run across high-volume telemetry.

## Problem Framing

Effective phishing detection for security operations needs to balance two competing operational constraints:

- **Resilience to evasion:** Detecting lookalike pages even when lexical indicators appear benign or obfuscated behind redirects and reputable infrastructure.
- **Precision under load:** Keeping false positives low enough that SOC analysts and automated email/web pipelines can act on alerts without creating review backlogs.

## Multi-Signal Pipeline Direction

The UEP-IQ approach focuses on unifying complementary signals rather than over-indexing on any single heuristic:

1. **URL and metadata normalization** to surface domain-age, structural anomalies, and redirect chains cheaply at ingestion time.
2. **Page structure and content representation** to inspect form targets, DOM patterns, and credential-harvesting intent.
3. **Visual / image-assisted verification** applied selectively when lightweight signals are ambiguous, capturing brand impersonation that text-only features miss.

## Evaluation Hygiene

When benchmarking phishing detectors, random train/test splits often leak infrastructure reuse and inflate apparent accuracy. Temporal splits, deduplication across shared hosting templates, and explicit false-positive analysis on legitimate login portals provide a much more realistic view of production behavior.
