
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.routes.recommendations import router as recommendation_router
from backend.app.api.routes.talks import router as talks_router

# Initialize the FastAPI application
app = FastAPI(
    title="TED Discover API",
    description="Backend API for the Personalized TED Talks Recommendation System",
    version="1.0.0"
)

# Allow requests from the frontend during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:8080",
        "https://ted-talk-recommendation-project.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(recommendation_router)
app.include_router(talks_router)

# Basic health check endpoint
@app.get("/api/health")
def health_check():
    return {
        "status": "success",
        "message": "TED Discover API is running"
    }
