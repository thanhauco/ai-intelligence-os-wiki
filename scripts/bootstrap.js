const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

const DIRECTORIES = [
  'apps/web/app/wiki',
  'apps/web/app/graph',
  'apps/web/app/feed',
  'apps/web/app/explore',
  'apps/web/app/entity',
  'apps/web/app/timeline',
  'apps/web/app/labs',
  'apps/web/app/voice',
  'apps/web/components',
  'apps/web/lib',
  'apps/web/hooks',
  'apps/web/styles',
  
  'apps/api',
  'apps/worker',
  'apps/ingestion-service',
  'apps/voice-agent',
  'apps/admin-dashboard',

  'packages/core/src',
  'packages/graph/src',
  'packages/vector/src',
  'packages/rag/src',
  'packages/llm/src',
  'packages/agents/src',
  'packages/workflows/src',
  'packages/memory/src',
  'packages/ingestion/src',
  'packages/summarization/src',
  'packages/entity-resolution/src',
  'packages/knowledge-synthesis/src',
  'packages/markdown-engine/src',
  'packages/ui-components/src',
  'packages/analytics/src',

  'infra/docker',
  'infra/k8s',
  'infra/terraform',
  'infra/temporal',
  'infra/kafka',

  'services/ingestion/x-stream',
  'services/ingestion/arxiv',
  'services/ingestion/github',
  'services/ingestion/rss',
  'services/ingestion/youtube',

  'services/processing/entity-extractor',
  'services/processing/deduplicator',
  'services/processing/embedding-worker',
  'services/processing/summarizer',
  'services/processing/topic-clusterer',

  'services/graph-service',
  'services/vector-service',
  'services/memory-service',

  'agents/news-agent',
  'agents/research-agent',
  'agents/wiki-agent',
  'agents/trend-agent',
  'agents/contradiction-agent',
  'agents/synthesis-agent',
  'agents/podcast-agent',

  'workflows/temporal',
  'workflows/langgraph',

  'knowledge/wiki',
  'knowledge/entities',
  'knowledge/timelines',
  'knowledge/reports',
  'knowledge/packs',

  'data/raw',
  'data/processed',
  'data/embeddings',
  'data/graphs',

  'prompts',
  'eval/retrieval_tests',
  'eval/summarization_tests',
  'eval/graph_quality_tests',

  'docs',
  'scripts'
];

function makeDirs() {
  console.log('🤖 Creating folder structure...');
  DIRECTORIES.forEach(dir => {
    const fullPath = path.join(ROOT_DIR, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(`Created: ${dir}`);
    }
  });
}

function createPackageJson(dirName, name) {
  const pkgJsonPath = path.join(ROOT_DIR, 'packages', dirName, 'package.json');
  if (!fs.existsSync(pkgJsonPath)) {
    const content = {
      name: `@wiki/${name}`,
      version: "1.0.0",
      private: true,
      type: "module",
      main: "./dist/index.js",
      types: "./dist/index.d.ts",
      scripts: {
        "build": "tsc",
        "dev": "tsc -w",
        "typecheck": "tsc --noEmit"
      },
      devDependencies: {
        "typescript": "^5.3.3"
      }
    };
    fs.writeFileSync(pkgJsonPath, JSON.stringify(content, null, 2));
    console.log(`Created package.json for @wiki/${name}`);
  }
}

function createPackageTsConfig(dirName) {
  const tsConfigPath = path.join(ROOT_DIR, 'packages', dirName, 'tsconfig.json');
  if (!fs.existsSync(tsConfigPath)) {
    const content = {
      extends: "../../tsconfig.json",
      compilerOptions: {
        outDir: "./dist",
        rootDir: "./src"
      },
      include: ["src/**/*"]
    };
    fs.writeFileSync(tsConfigPath, JSON.stringify(content, null, 2));
    console.log(`Created tsconfig.json for packages/${dirName}`);
  }
}

function createPackageIndex(dirName, name) {
  const indexPath = path.join(ROOT_DIR, 'packages', dirName, 'src', 'index.ts');
  if (!fs.existsSync(indexPath)) {
    const content = `/**
 * @wiki/${name} Package entrypoint
 */

export const getPackageInfo = () => {
  return {
    name: "@wiki/${name}",
    initializedAt: new Date().toISOString(),
    status: "active"
  };
};

export const greet = () => {
  console.log("Hello from @wiki/${name}!");
};
`;
    fs.writeFileSync(indexPath, content);
    console.log(`Created index.ts for packages/${dirName}`);
  }
}

function bootstrapPackages() {
  console.log('📦 Bootstrapping package configs...');
  const packagesDir = path.join(ROOT_DIR, 'packages');
  const packages = fs.readdirSync(packagesDir);
  
  packages.forEach(pkg => {
    const stat = fs.statSync(path.join(packagesDir, pkg));
    if (stat.isDirectory()) {
      createPackageJson(pkg, pkg);
      createPackageTsConfig(pkg);
      createPackageIndex(pkg, pkg);
    }
  });
}

function createNextJsApp() {
  console.log('🌐 Bootstrapping Next.js UI in apps/web...');
  const webPath = path.join(ROOT_DIR, 'apps/web');

  // package.json for Next.js app
  const pkgJsonPath = path.join(webPath, 'package.json');
  if (!fs.existsSync(pkgJsonPath)) {
    const content = {
      name: "web",
      version: "1.0.0",
      private: true,
      scripts: {
        "dev": "next dev",
        "build": "next build",
        "start": "next start",
        "lint": "next lint"
      },
      dependencies: {
        "next": "^14.1.0",
        "react": "^18.2.0",
        "react-dom": "^18.2.0",
        "lucide-react": "^0.320.0"
      },
      devDependencies: {
        "@types/node": "^20.11.0",
        "@types/react": "^18.2.48",
        "@types/react-dom": "^18.2.18",
        "typescript": "^5.3.3"
      }
    };
    fs.writeFileSync(pkgJsonPath, JSON.stringify(content, null, 2));
  }

  // tsconfig.json
  const tsConfigPath = path.join(webPath, 'tsconfig.json');
  if (!fs.existsSync(tsConfigPath)) {
    const content = {
      extends: "../../tsconfig.json",
      compilerOptions: {
        lib: ["dom", "dom.iterable", "esnext"],
        allowJs: true,
        skipLibCheck: true,
        strict: true,
        noEmit: true,
        esModuleInterop: true,
        module: "esnext",
        moduleResolution: "bundler",
        resolveJsonModule: true,
        isolatedModules: true,
        jsx: "preserve",
        incremental: true,
        plugins: [
          {
            "name": "next"
          }
        ],
        paths: {
          "@/*": ["./*"]
        }
      },
      include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
      exclude: ["node_modules"]
    };
    fs.writeFileSync(tsConfigPath, JSON.stringify(content, null, 2));
  }

  // globals.css with premium UI styles
  const cssPath = path.join(webPath, 'styles/globals.css');
  if (!fs.existsSync(cssPath)) {
    const content = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

:root {
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-display: 'Outfit', sans-serif;
  
  --background: #09090b;
  --foreground: #f4f4f5;
  
  --card: #18181b;
  --card-foreground: #f4f4f5;
  --card-border: rgba(255, 255, 255, 0.08);
  
  --primary: #8b5cf6;
  --primary-foreground: #ffffff;
  --secondary: #27272a;
  --secondary-foreground: #a1a1aa;
  
  --accent: #d946ef;
  --accent-glow: rgba(217, 70, 239, 0.15);
  --primary-glow: rgba(139, 92, 246, 0.15);
  
  --muted: #27272a;
  --muted-foreground: #71717a;
  
  --border: rgba(255, 255, 255, 0.08);
  --radius: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-sans);
  background-color: var(--background);
  color: var(--foreground);
  min-height: 100vh;
  overflow-x: hidden;
}

/* Premium Layout styles */
.dashboard-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 100vh;
}

.sidebar {
  background: rgba(24, 24, 27, 0.5);
  backdrop-filter: blur(12px);
  border-right: 1px solid var(--border);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.brand {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nav-item a {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  color: var(--secondary-foreground);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
}

.nav-item.active a, .nav-item a:hover {
  background: rgba(255, 255, 255, 0.03);
  color: var(--foreground);
  border: 1px solid var(--border);
}

.main-content {
  padding: 2.5rem;
  overflow-y: auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.title-section h1 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 2.25rem;
  letter-spacing: -0.02em;
}

.title-section p {
  color: var(--muted-foreground);
  margin-top: 0.5rem;
}

.grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.premium-card {
  background: linear-gradient(135deg, rgba(24, 24, 27, 0.8), rgba(24, 24, 27, 0.4));
  border: 1px solid var(--card-border);
  border-radius: var(--radius);
  padding: 1.5rem;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.premium-card:hover {
  transform: translateY(-4px);
  border-color: rgba(139, 92, 246, 0.3);
  box-shadow: 0 10px 30px -10px var(--primary-glow);
}

.premium-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--primary), var(--accent));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.premium-card:hover::before {
  opacity: 1;
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: rgba(139, 92, 246, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  margin-bottom: 1.25rem;
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.card-desc {
  color: var(--secondary-foreground);
  font-size: 0.95rem;
  line-height: 1.5;
}
`;
    fs.writeFileSync(cssPath, content);
  }

  // layout.tsx
  const layoutPath = path.join(webPath, 'app/layout.tsx');
  if (!fs.existsSync(layoutPath)) {
    const content = `import '../styles/globals.css';
import React from 'react';

export const metadata = {
  title: 'AI News Wiki & Living Knowledge OS',
  description: 'Karpathy-style LLM wiki and interactive exploration system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
`;
    fs.writeFileSync(layoutPath, content);
  }

  // page.tsx (Premium landing/dashboard page)
  const pagePath = path.join(webPath, 'app/page.tsx');
  if (!fs.existsSync(pagePath)) {
    const content = `import React from 'react';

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
`;
    fs.writeFileSync(pagePath, content);
  }
}

function createApiApp() {
  console.log('🐍 Bootstrapping FastAPI API Gateway in apps/api...');
  const apiPath = path.join(ROOT_DIR, 'apps/api');

  // main.py
  const mainPyPath = path.join(apiPath, 'main.py');
  if (!fs.existsSync(mainPyPath)) {
    const content = `from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Living Knowledge OS API Gateway",
    version="1.0.0",
    description="Gateway for agent coordination, graph querying, and ingestion management"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "status": "online",
        "service": "api-gateway",
        "version": "1.0.0"
    }

@app.get("/health")
async def health():
    return {"status": "healthy"}
`;
    fs.writeFileSync(mainPyPath, content);
  }

  // requirements.txt
  const reqPath = path.join(apiPath, 'requirements.txt');
  if (!fs.existsSync(reqPath)) {
    const content = `fastapi>=0.109.0
uvicorn>=0.27.0
pydantic>=2.6.0
neo4j>=5.16.0
qdrant-client>=1.7.0
google-generativeai>=0.3.2
openai>=1.12.0
langgraph>=0.0.10
`;
    fs.writeFileSync(reqPath, content);
  }
}

function run() {
  console.log('🤖 Starting bootstrap process...');
  makeDirs();
  bootstrapPackages();
  createNextJsApp();
  createApiApp();
  console.log('🚀 Bootstrap complete! Run "npm install" to configure the monorepo workspaces.');
}

run();
