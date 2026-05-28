# Architecture Overview - Living Knowledge OS

The Living Knowledge OS is a production-grade system designed to capture, process, store, reason over, and visualize AI developments. It is designed to scale from a solo builder setup to a startup-grade intelligence platform.

---

## 1. High-Level Subsystems

The system is composed of five distinct subsystems:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          1. INGESTION LAYER                             │
│     (X/Twitter Streams, arXiv API, RSS Feeds, GitHub Activity)          │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ (Raw Signal Event)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     2. KNOWLEDGE PROCESSING LAYER                      │
│     (Entity Extraction, Deduplication, Embeddings, Topic Clustering)    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ (Canonical Entities & Clusters)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          3. STORAGE LAYER                               │
│  ┌───────────────────────────────┐   ┌───────────────────────────────┐  │
│  │    Vector memory (Qdrant)     │   │     Graph Memory (Neo4j)      │  │
│  │   Semantic search, Embeddings │   │ Relationships, Citations, Time│  │
│  └───────────────────────────────┘   └───────────────────────────────┘  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ (Aggregated Memory Context)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         4. AGENTIC REASONING                            │
│    (Workflows & Agents: News, Research, Contradictions, Synthesis)     │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ (Synthesized Knowledge Output)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          5. EXPERIENCE LAYER                            │
│     (Next.js Dashboard, Live Feed, Graph Viewer, Markdown Wiki Pages)   │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Ingestion & Processing Flow

Data flows linearly through the processing pipeline before being written into storage.

```
 [ World ] ──────► [ Ingest Service ] ──────► [ Raw Data Dump ]
                                                    │
                                                    ▼
 [ Storage ] ◄──── [ Vector / Graph ] ◄─────── [ Processors ]
   (DBs)            (Link & Index)           (Extract & Dedupe)
```

1. **Ingestion**: Microservices (under `services/ingestion/`) poll RSS feeds, arXiv APIs, Twitter/X streams, and YouTube transcriptions. They dump raw payloads into `data/raw/`.
2. **Entity Extraction**: Text contents are parsed by LLMs to extract core entities (models, creators, concepts, libraries, events) and their relationships.
3. **Deduplication & Resolution**: Entities are matched against historical definitions to resolve duplicates (e.g. "Gemini 1.5 Pro" and "Gemini 1.5-Pro").
4. **Embeddings & Linkage**: Entities are embedded using vector models and inserted into Qdrant, while their relationships, timestamps, and citations are stored in Neo4j.

---

## 3. Dual Memory System (GraphRAG)

Retrieval combines vector-based similarity search with graph-based relational query paths.

```
                      ┌──────────────────┐
                      │   User Query     │
                      └────────┬─────────┘
                               │
                      ┌────────▼─────────┐
                      │ Hybrid Retriever │
                      └────┬────────┬────┘
                           │        │
          (Semantic Search)│        │(Citations & Relationships)
                           ▼        ▼
                      ┌────────┐┌────────┐
                      │ Qdrant ││ Neo4j  │
                      └────┬───┘└───┬────┘
                           │        │
             (Similar Doc) │        │(Connected Graph Context)
                           └────┬───┘
                                │
                                ▼
                      ┌──────────────────┐
                      │ Synthesis Agent  │
                      └────────┬─────────┘
                               │
                               ▼
                      ┌──────────────────┐
                      │   LLM Response   │
                      └──────────────────┘
```

- **Vector Memory (Qdrant)**: Houses dense embeddings of signal chunks. Excellent for semantic matching and finding similar topics.
- **Graph Memory (Neo4j)**: Maps how entities connect (e.g. `Model -> created_by -> Organization`, `Model -> outperforms -> BaseModel`). Maintains temporal properties like confidence, salience, and decay rate to answer questions like *"What changed about Model X over the last month?"*

---

## 4. Key Architectural Decisions

1. **Separation of Concerns**: Ingestion, processing, storage, reasoning, and presentation are isolated. If we swap Neo4j for Memgraph, or Qdrant for another vector database, only the package abstraction layers need modification.
2. **Generated Output Wiki**: The markdown files under `knowledge/` are generated artifacts. The source of truth resides in the database memory layers (Neo4j and Qdrant).
3. **Temporal Memory**: Every entity node is stamped with `created_at`, `updated_at`, `salience_score`, and `decay_rate` so the system can deprioritize stale news.
