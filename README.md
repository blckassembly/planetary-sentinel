# Planetary Sentinel

**Federated AI early warning for wildfire and emerging environmental threats.**

Planetary Sentinel is an interactive hackathon prototype that demonstrates how governments, utilities, Indigenous land managers, research institutions, drone operators, and emergency teams can collaborate without placing every participant's sensitive raw data in one centralized system.

The prototype detects known wildfire indicators and unfamiliar "zero-day" environmental changes, preserves uncertainty, compares independent sensors, and routes consequential decisions to qualified human reviewers.

## Live demo

[Launch Planetary Sentinel](https://planetary-sentinel-ai.dwoodson.chatgpt.site)

The current demonstration uses simulated operational data and does not issue real emergency alerts.

## What the prototype demonstrates

- Interactive regional risk map with selectable anomaly events
- Zero-day alerts with confidence, alternatives, provenance, and verification actions
- Multi-sensor trust scoring and independent corroboration
- A staged detect-to-human-review escalation protocol
- Federated regional nodes that keep sensitive raw information local
- Sanitized model and anomaly exchange across participating jurisdictions
- Explicit human authorization boundaries for field and emergency actions
- Responsive presentation for desktop and mobile judging

## Architecture

```text
Edge sensors and field devices
            |
            v
Independent regional nodes
  - local processing
  - local digital twins
  - local access policy
            |
            | signed, sanitized learning artifacts
            v
Federated cognition exchange
  - trust and poisoning checks
  - versioned consensus
  - anomaly fingerprints
            |
            v
Human-reviewed warning and response workflow
```

Raw high-resolution imagery, protected infrastructure locations, personal information, restricted operational records, and proprietary models are not automatically shared.

## How Codex and GPT-5.6 were used

**Codex powered by GPT-5.6 served as the primary development partner for this project.** The human creator supplied the mission, safety boundaries, federated operating model, and product direction. Codex and GPT-5.6 helped turn that direction into a working prototype by:

1. Structuring the original wildfire concept into a coherent product and system architecture.
2. Translating federated learning, zero-trust security, anomaly detection, and human oversight into an understandable user experience.
3. Generating and refining the React and TypeScript implementation.
4. Designing the interactive risk map, federation view, sensor-confidence display, and escalation workflow.
5. Stress-testing the product language so probabilistic alerts are not presented as proven facts.
6. Creating responsive styling, accessibility labels, metadata, and the social-preview artwork.
7. Running the production build, resolving platform issues, and preparing the deployable site.

Codex accelerated implementation and iteration, while the human creator retained control over the concept, product decisions, safety constraints, and final submission.

## Technology

- TypeScript
- React 19
- Next.js 16 application model
- vinext and Vite
- Cloudflare-compatible server output
- Responsive CSS
- OpenAI Codex
- GPT-5.6

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open the local address printed by the development server.

Create a production build with:

```bash
npm run build
```

## Safety and limitations

Planetary Sentinel is a decision-support prototype, not an autonomous emergency authority. It cannot independently order evacuations, authorize prescribed burns or destructive treatment, make criminal accusations, or replace qualified incident commanders. Production deployment would require validated environmental models, authoritative data agreements, jurisdiction-specific controls, independent security review, and extensive field testing.

## Future direction

The longer-term platform can expand from wildfire into flood, drought, ecological change, infrastructure disruption, and other emerging environmental hazards while preserving the same federated, zero-trust, human-governed foundation.
