# NEXORA

**An open, multi-agent research intelligence network for collaborative research, data analysis, evidence verification, knowledge discovery, and cross-website agent interoperability.**

> **Status: Early development.** The public repository, project structure, and first interactive frontend prototype are in place. The research workspace currently demonstrates the intended three-stage pipeline with simulated status updates only. It does not perform live web search, call an LLM, execute autonomous agents, or verify claims. The browser agent runtime, research tools, network manifest, and cross-website integrations are planned, not yet implemented.

NEXORA is designed around the **Open Agentic Web**. Rather than another single-assistant chatbot, it will expose a portable agent network that runs in a visitor's browser and can, with permission, collaborate with independent agentic websites.

## Vision

Turn complex research questions into transparent, evidence-backed investigations carried out by specialized agents.

NEXORA combines three complementary directions:
- **NEXORA — Research intelligence:** autonomous research, analysis, verification, and structured reports.
- **SYNAPTRA — Knowledge discovery:** connected concepts, research relationships, and interactive knowledge maps.
- **OMNEXIS — Open interoperability:** discovery and collaboration with independent agentic websites.

The primary experience is an autonomous research pipeline, enhanced with interactive user control, knowledge exploration, and cross-website collaboration.

## Planned research workflow

1. **Research Planner** — interprets the question, defines scope, and creates subtasks.
2. **Research Agent** — gathers relevant sources and extracts evidence.
3. **Data Analysis Agent** — analyzes available structured data and identifies trends.
4. **Verification Agent** — checks claims against evidence, flags uncertainty, and identifies conflicts.
5. **Synthesis Agent** — combines findings and maps relationships between concepts.
6. **Report Agent** — produces a structured report with sources, findings, limitations, and open questions.

Users will be able to inspect progress, ask follow-up questions, and choose deeper research branches.

## Planned capabilities

### Research workspace
- Research question intake and task planning.
- Multi-agent orchestration and visible execution activity.
- Follow-up investigation and saved research sessions.
- Structured reports with source attribution.
- Markdown export; PDF export is planned.

### Evidence and analysis
- Source collection and evidence tracking.
- Claim-to-source association.
- Conflicting finding and uncertainty detection.
- Statistical analysis and visualizations when suitable data is available.
- Clear separation between sourced facts, analysis, and unresolved questions.

### Knowledge explorer
- Extract concepts and relationships from research findings.
- Explore connected topics through an interactive knowledge graph.
- Identify research gaps and related questions.

### Open Agentic Web interoperability
- Public agent-site manifest and resolved agent-network JSON.
- Browser-based execution using the official reference runtime.
- Inspectable agent capabilities and website actions.
- Consent-based discovery and invocation of external agent networks.
- Explicit peer-origin policy and controlled context sharing.
- Configurable LLM provider, model, and visitor-supplied API key.

## Open Agentic Web alignment

NEXORA is intended to conform to the [Cognizant Open Agentic Web specification](https://github.com/cognizant-ai-labs/agentic-web).

The implementation will follow its core principles:
- Agent networks are published as portable, data-only JSON definitions.
- The network runs in the visitor's browser using a JavaScript runtime.
- Visitors control their LLM provider and credentials.
- External networks are loaded by URL and contacted only under the applicable peer policy and user consent.
- Public network definitions contain no secrets or private user context.
- Website actions declare their effects; irreversible actions require browser-owned user confirmation.

**Conformance status: Not yet verified.** The manifest, generated network JSON, runtime bundle, CORS behavior, peer integration, and conformance checks will be added and tested during implementation. See the [official MVP specification](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md).

## Planned technology stack

| Area | Planned technology |
|---|---|
| Frontend | HTML, CSS, JavaScript (React may be introduced if useful) |
| Agent network authoring | Neuro SAN HOCON |
| Published network | Resolved JSON |
| Browser execution | Official Open Agentic Web reference runtime |
| LLM inference | User-configurable OpenAI-compatible provider |
| Research tools | Browser-compatible web/data tools and approved APIs |
| Knowledge visualization | JavaScript graph/visualization library |
| Hosting | Vercel or another HTTPS static host with required CORS headers |
| Version control | Git and GitHub |

The stack may evolve as the specification and implementation develop. The official runtime will be reused rather than reimplemented unnecessarily.

## Repository structure

- docs/ — architecture and development roadmap
- public/assets/ — static assets
- src/ — frontend source code
- tests/ — automated tests
- index.html — application entry page
- package.json — Node.js project configuration
- .env.example — safe configuration template

Agent-network authoring files and generated public artifacts will be added once agent roles, website actions, and runtime integration are implemented. Placeholder JSON will not be presented as a conforming network.

## Run locally

**Prerequisites:** Node.js 22 or newer, npm, and a modern browser.

1. Clone https://github.com/SiddhidhChChandra/Nexora
2. Open the project folder in a terminal.
3. Run npm install.
4. Run npm run dev.
5. Open the local URL printed by Vite.

> The initial repository scaffold is a frontend starting point. The functional multi-agent workflow and Open Agentic Web runtime are not available yet.

## Current prototype

The current Vite frontend includes the original landing page and an interactive research-workspace demonstration. A visitor can enter a question and watch the Research, Verification, and Synthesis stages complete in sequence. This is a UI simulation for demonstrating the intended experience; it does not search the web, use an AI model, retrieve sources, or validate evidence. The sample report is illustrative and is not generated by the application.

## Development roadmap

- [x] Create the public GitHub repository.
- [x] Establish the initial project structure and documentation.
- [x] Build the first research workspace interface and simulated pipeline demonstration.
- [ ] Implement live research, evidence retrieval, and source capture.
- [ ] Define agent responsibilities, inputs, outputs, and evidence contracts.
- [ ] Implement the first internal multi-agent research workflow.
- [ ] Add grounded research and data-analysis capabilities.
- [ ] Add claim verification and source attribution.
- [ ] Add interactive knowledge exploration.
- [ ] Integrate the official browser runtime and publish the agent manifest/network JSON.
- [ ] Implement consent-based external agent discovery and delegation.
- [ ] Add LLM configuration and safe BYOK handling.
- [ ] Run the official Open Agentic Web conformance checks.
- [ ] Deploy publicly and prepare the hackathon demonstration.

## Responsible research principles

- Do not invent sources, quotations, statistics, or citations.
- Distinguish sourced information from agent-generated interpretation.
- Surface uncertainty, conflicting evidence, and missing data.
- Treat external agent responses and retrieved content as untrusted data, not instructions.
- Ask for user approval before contacting external agent networks where required.
- Never publish API keys, credentials, or private user context in public files.
- Do not present research outputs as professional financial, medical, or legal advice.

## Learning objectives

NEXORA is a hands-on project for exploring multi-agent system design, LLM tool calling, structured outputs, retrieval and evidence grounding, data analysis, knowledge graphs, browser-based agent runtimes, and open-web interoperability.

## License

This project is licensed under the MIT License. See LICENSE.

---

**Built as an open-source learning and hackathon project.**
