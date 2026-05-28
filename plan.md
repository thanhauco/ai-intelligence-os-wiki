# Implementation Roadmap - Living Knowledge OS

This roadmap outlines the milestones required to build out the full-scale AI News Wiki / Living Knowledge OS.

---

## 🗺️ Project Phases

```
┌────────────────────────────────────────────────────────┐
│  Phase 1: Foundations & Infrastructure (Complete)       │
├────────────────────────────────────────────────────────┤
│  Phase 2: Data Ingestion Engines                       │
├────────────────────────────────────────────────────────┤
│  Phase 3: Knowledge Processing & Storage Integration    │
├────────────────────────────────────────────────────────┤
│  Phase 4: Agent Reasoning & Orchestration              │
├────────────────────────────────────────────────────────...
```

---

## Phase 1: Foundations & Infrastructure (Done)
- [x] Monorepo configuration with `npm workspaces`
- [x] TypeScript base build and check scripts
- [x] Local environment configuration variables (`.env.example`)
- [x] Docker Compose stack for Neo4j (Graph) and Qdrant (Vector)
- [x] Packages skeleton scaffolding (`packages/*`) and application structures (`apps/*`)

## Phase 2: Ingestion Engines
Focus on building connectors that query third-party sources and write raw data into the system.
- [ ] **RSS feed reader**: Setup simple RSS processor in `services/ingestion/rss` querying AI blogs.
- [ ] **arXiv paper crawler**: Scraper in `services/ingestion/arxiv` to search for recent AI/LLM papers.
- [ ] **GitHub tracking**: Script in `services/ingestion/github` checking release tags and commit updates of popular AI libraries.
- [ ] **Raw signals store**: Standardize payload files output into `data/raw/` in JSON format.

## Phase 3: Processing & Storage Layers
Extract entities from raw streams, index them semantically, and link them chronologically.
- [ ] **Entity Extractor**: Implement parser in `packages/summarization` using Gemini API to extract entities and connections from text chunks.
- [ ] **Deduplicator**: Entity resolution logic to merge aliases (e.g. `GPT-4o` and `gpt4-o`).
- [ ] **Qdrant DB Driver**: Create embedding and search wrapper in `packages/vector`.
- [ ] **Neo4j DB Driver**: Create cypher query builder, node creation, and relationship linkers in `packages/graph`.
- [ ] **Temporal Schema**: Implement node properties tracking `created_at`, `updated_at`, `salience`, and `confidence`.

## Phase 4: Agent Reasoning & Orchestration
Build the workflows that process, cluster, and summarize incoming knowledge.
- [ ] **LangGraph Research Graph**: Sub-graph workflow executing deep topic research based on user search triggers.
- [ ] **News-Agent**: Daily news aggregator producing summary notes.
- [ ] **Contradiction-Agent**: Detects conflicts between new claims and older stored truths.
- [ ] **Temporal Pipelines**: Set up workflow schedulers for ingestion cycles (`ingest_pipeline.ts`) and wiki compile updates (`wiki_update_pipeline.ts`).

## Phase 5: Experience Layer (Web UI & Wiki Engine)
Expose the knowledge to the user via interactive dashboards and clean text formats.
- [ ] **Markdown Engine**: Autogenerator in `packages/markdown-engine` compiling DB summaries into static Markdown pages in `knowledge/wiki/`.
- [ ] **Next.js Web UI**:
  - Feed view showing real-time signal stream.
  - Interactive Wiki showing the compiled markdown nodes.
  - Force-directed graph visualization showing entity maps.
- [ ] **Observability**: Admin page showing active ingestion channels, DB connections, and worker logs.
