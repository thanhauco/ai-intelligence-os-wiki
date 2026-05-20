import React from 'react';

export default function Dashboard() {
  return (
    <div className="dashboard-grid">
      <aside className="sidebar">
        <div className="brand">
          <span>🧠</span>
          <span>KnowledgeOS</span>
        </div>
        
        <nav style={{ marginTop: '2rem' }}>
          <ul className="nav-links">
            <li className="nav-item active">
              <a href="#">🏠 Overview</a>
            </li>
            <li className="nav-item">
              <a href="#">📖 Wiki Space</a>
            </li>
            <li className="nav-item">
              <a href="#">🕸️ Graph Explorer</a>
            </li>
            <li className="nav-item">
              <a href="#">⚡ Ingestion Feeds</a>
            </li>
            <li className="nav-item">
              <a href="#">🎛️ Observability</a>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="title-section">
            <h1>Living Knowledge OS</h1>
            <p>Real-time continuous AI ingestion, synthesis, and temporal GraphRAG memory.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#a1a1aa', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.08)' }}>
              🟢 System Online
            </span>
          </div>
        </header>

        <section className="grid-cards">
          <div className="premium-card">
            <div className="card-icon">📥</div>
            <h3 className="card-title">Continuous Ingestion</h3>
            <p className="card-desc">Monitoring X, RSS, arXiv papers, and GitHub activities for raw signal captures.</p>
          </div>

          <div className="premium-card">
            <div className="card-icon">🧠</div>
            <h3 className="card-title">Temporal GraphRAG</h3>
            <p className="card-desc">Bidirectional entity links powered by Neo4j & Qdrant with historic decay scores.</p>
          </div>

          <div className="premium-card">
            <div className="card-icon">📝</div>
            <h3 className="card-title">Karpathy-Style Wiki</h3>
            <p className="card-desc">Markdown-first compiled wiki generated as the output of multi-agent reasoning paths.</p>
          </div>
        </section>

        <div style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', background: 'rgba(24,24,27,0.4)', padding: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1rem' }}>Recent Ingested Signals</h2>
          <p style={{ color: '#71717a' }}>No signals ingested yet. Start the ingestion pipelines to begin processing records.</p>
        </div>
      </main>
    </div>
  );
}
