# AI News Wiki / Living Knowledge OS

A production-grade system combining a Karpathy-style LLM Wiki (markdown-first cognition), Lex-style interactive exploration, Scoble-style continuous AI firehose ingestion, and GraphRAG-based temporal memory & agentic synthesis.

## Monorepo Architecture

This project is organized as an npm-based monorepo with the following subsystems:

```
ai-intelligence-os/
├── apps/                         # Subsystem entrypoints & applications
│   ├── web/                      # Next.js UI (main product)
│   ├── api/                      # FastAPI / gateway service
│   ├── worker/                   # Background processing workers
│   ├── ingestion-service/        # RSS, arXiv, GitHub, X ingestion
│   ├── voice-agent/              # Voice tutor / podcast mode
│   └── admin-dashboard/          # System observability dashboard
├── packages/                     # Shared packages & library modules
│   ├── core/                     # Shared types & domain models
│   ├── graph/                    # Neo4j/Memgraph connector layer
│   ├── vector/                   # Qdrant embedding & search layer
│   ├── rag/                      # GraphRAG & hybrid search logic
│   ├── llm/                      # LLM service client abstraction
│   ├── agents/                   # Agent behaviors & states
│   ├── workflows/                # Orchestration workflows
│   ├── memory/                   # Episodic memory and forgetting engine
│   ├── ingestion/                # HTML parsers & feed connectors
│   ├── summarization/            # Text summarizers & wiki generator
│   ├── entity-resolution/        # Duplication & canonical entity resolver
│   ├── knowledge-synthesis/      # Wiki and trend auto-synthesis
│   ├── markdown-engine/          # Karpathy-style wiki page compiler
│   ├── ui-components/            # Shared UI design system
│   └── analytics/                # Trend & signal analysis
├── infra/                        # Docker, Kubernetes, Terraform deployment configs
├── services/                     # Microservice instances
├── agents/                       # Specialized agent implementations
├── workflows/                    # LangGraph and Temporal workflows
├── knowledge/                    # Generated Markdown outputs (Artifacts)
├── data/                         # DB caches, raw dumps, embeddings
└── prompts/                      # LLM system prompts
```

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- [Docker](https://www.docker.com/) & Docker Compose
- API Keys for LLM Providers (Google Gemini / OpenAI / Anthropic)

## Getting Started

1. **Bootstrap the workspace:**
   ```bash
   npm run bootstrap
   ```
   This script scaffolds all individual packages, workspace configs, and placeholder code files.

2. **Configure your environment:**
   Copy `.env.example` to `.env` and fill in your configuration:
   ```bash
   cp .env.example .env
   ```

3. **Start local infrastructure (Databases):**
   ```bash
   docker compose up -d
   ```

4. **Install dependencies:**
   ```bash
   npm install
   ```

5. **Start Development Servers:**
   - Web App: `npm run dev:web`
   - API Gateway: `npm run dev:api`
