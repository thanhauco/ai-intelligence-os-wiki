from fastapi import FastAPI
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
