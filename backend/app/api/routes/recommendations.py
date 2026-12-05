
from fastapi import APIRouter, HTTPException, Query

from backend.app.services.recommendation_service import (
    talks_df,
    get_recommendations,
    convert_talk_to_frontend
)

router = APIRouter(
    prefix="/recommendations",
    tags=["Recommendations"]
)


@router.get("/{talk_id}")
def recommend_talks(
    talk_id: int,
    k: int = Query(default=5, ge=1, le=20)
):
    if talk_id < 0 or talk_id >= len(talks_df):
        raise HTTPException(
            status_code=404,
            detail="TED Talk not found"
        )

    try:
        results = get_recommendations(talk_id, k)

        items = []

        for result in results:
            recommended_talk = convert_talk_to_frontend(
                result["talk_id"]
            )

            items.append({
                "talk": recommended_talk,
                "similarity": result["similarity_score"],
                "sharedTerms": [],
                "explanation": "Recommended based on content similarity with the selected TED Talk."
            })

        return {
            "seed": convert_talk_to_frontend(talk_id),
            "items": items,
            "isSample": False
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
