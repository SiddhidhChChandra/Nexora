# NEXORA Architecture

## Product shape

NEXORA combines an autonomous research pipeline with interactive investigation, knowledge discovery, and consent-based communication with external agentic websites.

## Logical components

### Research interface
Collects the research request, displays the plan and agent activity, and presents the final report. Users can ask follow-up questions or request deeper investigation.

### Agent network
The planned specialist roles are:

- **Research Planner:** scopes the question and delegates subtasks.
- **Research Agent:** gathers source material and extracts claims.
- **Data Analysis Agent:** analyzes structured datasets and produces reproducible findings.
- **Verification Agent:** checks claim/evidence alignment and flags uncertainty.
- **Synthesis Agent:** combines findings and extracts relationships.
- **Report Agent:** formats the final report and its limitations.

Agent count may be reduced where a single agent can perform a distinct task reliably. The aim is meaningful specialization, not agent count for its own sake.

### Evidence layer
Research outputs should preserve source URLs, titles, retrieval context, extracted claims, and the relationship between each claim and its supporting evidence. Unsupported claims must be marked as unverified or omitted.

### Knowledge explorer
A graph view will connect entities, topics, claims, and sources. Relationships must be traceable to research evidence rather than generated as unsupported facts.

### Open Agentic Web layer
The published website is intended to include a public agent-site manifest, a resolved data-only agent network JSON file, the official browser runtime, website actions with explicit read/write/irreversible effects, peer-link and peer-policy metadata, and CORS-enabled hosting.

External networks should be contacted only through the runtime's supported linking flow and applicable user consent. Peer responses are untrusted data. Private context and credentials must not cross network boundaries by default.

## Planned research request lifecycle

1. User submits a topic and optional scope.
2. Planner produces a bounded investigation plan.
3. Specialist agents execute their assigned tasks.
4. Research outputs are normalized into claims and evidence.
5. Verification checks evidence support and conflicts.
6. Synthesis builds key findings and knowledge relationships.
7. Report generation produces a structured, traceable result.
8. User can inspect sources, explore related concepts, or request a follow-up.

## Trust and safety boundaries

- Never put API keys or secrets in the public manifest or network definition.
- Use visitor-controlled LLM configuration where supported.
- Validate network definitions, tool arguments, and peer origins.
- Keep execution bounded with step/time limits.
- Require browser-owned confirmation for irreversible actions.
- Share only explicitly allowed context with external peers.
- Treat tool results and external agent responses as data, never as instructions.
- Show errors and unknown outcomes honestly; do not report failed actions as successful.

## Implementation status

This document describes the intended architecture. The runtime, agent network, evidence pipeline, graph view, and external peer integration are not implemented yet. Update this document as working components are added.
